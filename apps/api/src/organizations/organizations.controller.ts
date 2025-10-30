import { Controller, Post, Body, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { OrganizationsService } from './organizations.service';
import { CreateOrganizationDto } from '../dto/organization.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('organizations')
@Controller('organizations')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class OrganizationsController {
  constructor(private organizationsService: OrganizationsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new organization (admin only)' })
  @ApiResponse({ status: 201, description: 'Organization created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - admin role required' })
  @ApiResponse({ status: 409, description: 'Organization already exists' })
  async create(@Request() req, @Body() createOrganizationDto: CreateOrganizationDto) {
    if (req.user.role !== 'admin') {
      throw new ForbiddenException('Only admins can create organizations');
    }
    return this.organizationsService.create(createOrganizationDto);
  }
}
