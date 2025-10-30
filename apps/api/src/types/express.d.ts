import { User as UserEntity } from '../entities/user.entity';

declare global {
  namespace Express {
    interface Request {
      user?: UserEntity;
      orgId?: string;
    }
  }
}
