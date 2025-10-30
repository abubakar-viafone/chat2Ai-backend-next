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

  async getOverview(orgId: string) {
    const organization = await this.organizationRepository.findOne({
      where: { id: orgId },
    });

    if (!organization) {
      return {
        totalOrganizations: 0,
        totalAgents: 0,
        conversationsToday: 0,
        aiAcceptanceRate: 0,
        avgResponseTime: 0,
        activeConversations: 0,
      };
    }

    const totalAgents = await this.userRepository.count({
      where: { orgId, role: 'agent', status: 'active' },
    });

    return {
      totalOrganizations: 1,
      totalAgents,
      conversationsToday: 0,
      aiAcceptanceRate: 0,
      avgResponseTime: 0,
      activeConversations: 0,
    };
  }
}
