import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Organization } from '../entities/organization.entity';
import { User } from '../entities/user.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Organization)
    private organizationRepository: Repository<Organization>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async getOverview() {
    const totalOrganizations = await this.organizationRepository.count();
    const totalAgents = await this.userRepository.count({
      where: { role: 'agent', status: 'active' },
    });

    return {
      totalOrganizations,
      totalAgents,
      conversationsToday: 0,
      aiAcceptanceRate: 0,
      avgResponseTime: 0,
      activeConversations: 0,
    };
  }
}
