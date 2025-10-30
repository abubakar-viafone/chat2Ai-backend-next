import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Organization } from '../entities/organization.entity';
import { CreateOrganizationDto } from '../dto/organization.dto';

@Injectable()
export class OrganizationsService {
  constructor(
    @InjectRepository(Organization)
    private organizationRepository: Repository<Organization>,
  ) {}

  async create(createOrganizationDto: CreateOrganizationDto) {
    const existing = await this.organizationRepository.findOne({
      where: { name: createOrganizationDto.name },
    });

    if (existing) {
      throw new ConflictException('Organization with this name already exists');
    }

    const organization = this.organizationRepository.create({
      name: createOrganizationDto.name,
      domain: createOrganizationDto.domain,
      region: createOrganizationDto.region,
      storagePolicyJson: createOrganizationDto.storagePolicy || { mode: 'managed' },
    });

    return this.organizationRepository.save(organization);
  }

  async findOne(id: string) {
    return this.organizationRepository.findOne({ where: { id } });
  }

  async findAll() {
    return this.organizationRepository.find();
  }
}
