import { IsString, IsOptional, IsObject } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrganizationDto {
  @ApiProperty({ example: 'Acme Corp' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'acme.com' })
  @IsString()
  domain: string;

  @ApiProperty({ example: 'us-east-1' })
  @IsString()
  region: string;

  @ApiPropertyOptional({ example: { mode: 'managed' } })
  @IsOptional()
  @IsObject()
  storagePolicy?: Record<string, any>;
}
