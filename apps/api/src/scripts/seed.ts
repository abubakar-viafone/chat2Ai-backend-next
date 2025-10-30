import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { config } from 'dotenv';
import { Organization } from '../entities/organization.entity';
import { User } from '../entities/user.entity';
import { Session } from '../entities/session.entity';

config();

const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [Organization, User, Session],
  synchronize: true,
});

async function seed() {
  try {
    await AppDataSource.initialize();
    console.log('📊 Database connection established');

    const organizationRepo = AppDataSource.getRepository(Organization);
    const userRepo = AppDataSource.getRepository(User);

    let organization = await organizationRepo.findOne({
      where: { name: 'Chat2AI Demo Org' },
    });

    if (!organization) {
      organization = organizationRepo.create({
        name: 'Chat2AI Demo Org',
        domain: 'chat2ai.com',
        region: 'us-east-1',
        storagePolicyJson: { mode: 'managed' },
      });
      await organizationRepo.save(organization);
      console.log('✅ Created organization: Chat2AI Demo Org');
    } else {
      console.log('⏭️  Organization already exists');
    }

    const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@chat2ai.com';
    const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'admin123';

    let admin = await userRepo.findOne({
      where: { email: adminEmail },
    });

    if (!admin) {
      const passwordHash = await bcrypt.hash(adminPassword, 10);
      admin = userRepo.create({
        orgId: organization.id,
        email: adminEmail,
        passwordHash,
        role: 'admin',
        status: 'active',
      });
      await userRepo.save(admin);
      console.log(`✅ Created admin user: ${adminEmail}`);
      console.log(`🔐 Password: ${adminPassword}`);
    } else {
      console.log('⏭️  Admin user already exists');
    }

    console.log('\n🎉 Seed completed successfully!');
    console.log(`\n📝 Login credentials:`);
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword}\n`);

    await AppDataSource.destroy();
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();
