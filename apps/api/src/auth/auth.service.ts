import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { Session } from '../entities/session.entity';
import { LoginDto, RefreshTokenDto } from '../dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Session)
    private sessionRepository: Repository<Session>,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    const user = await this.userRepository.findOne({
      where: { email: loginDto.email },
      relations: ['organization'],
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.status !== 'active') {
      throw new UnauthorizedException('Account is not active');
    }

    user.lastLoginAt = new Date();
    await this.userRepository.save(user);

    const accessToken = this.generateAccessToken(user);
    const refreshToken = await this.generateRefreshToken(user);

    const { passwordHash, ...userWithoutPassword } = user;

    return {
      accessToken,
      refreshToken,
      user: userWithoutPassword,
    };
  }

  async refresh(refreshTokenDto: RefreshTokenDto) {
    try {
      const payload = this.jwtService.verify(refreshTokenDto.refreshToken, {
        secret: process.env.REFRESH_SECRET || 'default-refresh-secret',
      });

      const sessions = await this.sessionRepository.find({
        where: { userId: payload.sub },
        relations: ['user', 'user.organization'],
      });

      if (!sessions || sessions.length === 0) {
        throw new UnauthorizedException('No sessions found');
      }

      const userOrgId = sessions[0].user.orgId;
      const orgScopedSessions = sessions.filter(s => s.orgId === userOrgId);

      if (!orgScopedSessions || orgScopedSessions.length === 0) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      let validSession = null;
      for (const session of orgScopedSessions) {
        if (session.expiresAt < new Date()) {
          await this.sessionRepository.delete({ id: session.id });
          continue;
        }

        const isValidToken = await bcrypt.compare(refreshTokenDto.refreshToken, session.refreshTokenHash);
        if (isValidToken) {
          validSession = session;
          break;
        }
      }

      if (!validSession) {
        throw new UnauthorizedException('Invalid or expired refresh token');
      }

      await this.sessionRepository.delete({ id: validSession.id });

      const accessToken = this.generateAccessToken(validSession.user);
      const newRefreshToken = await this.generateRefreshToken(validSession.user);

      return {
        accessToken,
        refreshToken: newRefreshToken,
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async getMe(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['organization'],
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const { passwordHash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  private generateAccessToken(user: User): string {
    const payload = { 
      sub: user.id, 
      email: user.email, 
      role: user.role, 
      orgId: user.orgId 
    };
    return this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET || 'default-secret-change-me',
      expiresIn: '15m',
    });
  }

  private async generateRefreshToken(user: User): Promise<string> {
    const payload = { sub: user.id };
    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.REFRESH_SECRET || 'default-refresh-secret',
      expiresIn: '7d',
    });

    const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await this.sessionRepository.save({
      userId: user.id,
      orgId: user.orgId,
      refreshTokenHash,
      expiresAt,
    });

    return refreshToken;
  }
}
