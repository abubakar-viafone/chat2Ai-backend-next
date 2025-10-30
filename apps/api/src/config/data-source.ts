import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { Organization } from '../entities/organization.entity';
import { User } from '../entities/user.entity';
import { Session } from '../entities/session.entity';

config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [Organization, User, Session],
  migrations: ['src/migrations/*.ts'],
  synchronize: process.env.NODE_ENV === 'development',
  logging: false,
});
