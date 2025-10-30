# Chat2AI - Employee Augmentation System

**Step 1 MVP**: Authentication, Organizations, and Admin Dashboard

Chat2AI is a multi-tenant AI-powered employee augmentation platform that enhances customer-facing agents through intelligent assistance, knowledge base integration, and company API orchestration.

## 🏗️ Architecture

This is a monorepo containing:

```
chat2ai/
├── apps/
│   ├── api/          # NestJS backend (REST API)
│   └── web/          # Next.js frontend (Admin CMS)
├── packages/
│   └── types/        # Shared TypeScript types
└── infra/
    └── docker-compose.yml  # Local development infrastructure
```

## 🚀 Tech Stack

### Backend (apps/api)
- **NestJS** - Progressive Node.js framework
- **TypeORM** - Database ORM
- **PostgreSQL** - Primary database (Replit managed)
- **Redis** - Session storage and caching
- **JWT** - Authentication (HS256 with access/refresh tokens)
- **Swagger/OpenAPI** - API documentation
- **class-validator** - Request validation

### Frontend (apps/web)
- **Next.js 14+** - React framework with App Router
- **Tailwind CSS** - Utility-first styling
- **TypeScript** - Type safety
- **Axios** - HTTP client with interceptors
- **js-cookie** - Cookie management

## 📋 Features Implemented (Step 1)

### ✅ Backend API
1. **Authentication System**
   - POST `/auth/login` - Email/password authentication
   - POST `/auth/refresh` - Token rotation and renewal
   - GET `/auth/me` - Current user profile with organization

2. **Organization Management**
   - POST `/organizations` - Create new organization
   - Multi-tenant data isolation via `org_id`

3. **Admin Dashboard**
   - GET `/admin/overview` - KPI metrics and statistics

4. **Security Features**
   - JWT access tokens (15 min expiry)
   - Refresh tokens (7 day expiry) with rotation
   - Password hashing with bcrypt
   - Request-scoped tenant middleware
   - Protected routes with JWT guards

5. **Database Entities**
   - `organizations` - Multi-tenant organizations
   - `users` - User accounts with roles (admin, agent, viewer)
   - `sessions` - Refresh token management

### ✅ Frontend Web App
1. **Pages**
   - `/login` - Authentication page with credentials
   - `/admin/overview` - Dashboard with KPIs

2. **Features**
   - Protected routes with authentication guards
   - Automatic token refresh on 401 errors
   - HttpOnly cookie-based JWT storage
   - Responsive UI with Tailwind CSS

## 🔧 Setup & Installation

### Prerequisites
- Node.js 18+ (included in Replit)
- PostgreSQL (Replit managed database)
- Redis (optional for local dev)

### Environment Variables

Copy `.env.example` to `.env` (already configured for Replit):

```env
# Database (Replit managed)
DATABASE_URL=postgresql://...
PGHOST=...
PGPORT=5432
PGUSER=...
PGPASSWORD=...
PGDATABASE=...

# JWT Secrets
JWT_SECRET=your-secret-here
REFRESH_SECRET=your-refresh-secret-here
SESSION_SECRET=your-session-secret-here

# Redis (optional)
REDIS_URL=redis://localhost:6379

# Seed Data
SEED_ADMIN_EMAIL=admin@chat2ai.com
SEED_ADMIN_PASSWORD=admin123

# Server Config
PORT=5000
WEB_URL=http://localhost:3000
NODE_ENV=development
```

### Installation

```bash
# Install all dependencies (root + workspaces)
npm install

# Seed the database with initial organization and admin user
npm run seed
```

### Running the Application

```bash
# Start the API server (runs on port 5000)
npm run api

# Start the web frontend (runs on port 3000)
npm run web

# Or run both in separate terminals
npm run dev  # Runs API by default
```

## 📚 API Documentation

Once the API is running, access the interactive Swagger documentation:

**URL**: http://localhost:5000/docs

### Available Endpoints

#### Authentication
- `POST /auth/login` - Login with email/password
- `POST /auth/refresh` - Refresh access token
- `GET /auth/me` - Get current user profile

#### Organizations
- `POST /organizations` - Create new organization (requires auth)

#### Admin
- `GET /admin/overview` - Dashboard overview with KPIs (requires auth)

## 🔐 Default Credentials

After running the seed script:

```
Email: admin@chat2ai.com
Password: admin123
```

## 🧪 Testing the API

### 1. Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@chat2ai.com", "password": "admin123"}'
```

### 2. Get User Profile
```bash
curl -X GET http://localhost:5000/auth/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 3. Get Admin Overview
```bash
curl -X GET http://localhost:5000/admin/overview \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## 📊 Database Schema

### Organizations
- `id` (UUID) - Primary key
- `name` (String) - Organization name
- `domain` (String) - Company domain
- `region` (String) - Data residency region
- `storagePolicyJson` (JSONB) - Storage configuration
- `createdAt`, `updatedAt` - Timestamps

### Users
- `id` (UUID) - Primary key
- `orgId` (UUID) - Foreign key to organizations
- `email` (String) - Unique email address
- `passwordHash` (String) - Bcrypt hashed password
- `role` (Enum) - admin | agent | viewer
- `status` (Enum) - active | inactive | suspended
- `lastLoginAt` (Timestamp) - Last login time
- `createdAt`, `updatedAt` - Timestamps

### Sessions
- `id` (UUID) - Primary key
- `userId` (UUID) - Foreign key to users
- `refreshTokenHash` (String) - Hashed refresh token
- `expiresAt` (Timestamp) - Expiration time
- `createdAt` - Creation timestamp

## 🔄 Multi-Tenancy

All requests are automatically scoped to the authenticated user's organization via:

1. **JWT Payload** - Contains `orgId` from user's organization
2. **Tenant Middleware** - Extracts `orgId` and adds to request context
3. **Database Queries** - Filter by `org_id` for data isolation

## 🚦 Handoff Checks (Step 1 → Step 2)

### ✅ Completed
- [x] User can login with seeded credentials
- [x] JWT tokens are generated and validated correctly
- [x] Refresh token rotation works
- [x] Organization can be created via API
- [x] `org_id` resolves from authenticated user
- [x] `/admin/overview` returns 200 with mock statistics
- [x] OpenAPI documentation available at `/docs`
- [x] Database entities created with TypeORM
- [x] Multi-tenant middleware active
- [x] Frontend login page functional
- [x] Frontend admin dashboard displays KPIs
- [x] Protected routes require authentication

### 🔜 Ready for Step 2
- WhatsApp Cloud API integration
- Knowledge base upload and ingestion
- API registration (Swagger/Postman import)
- Agent invitation system
- Vector database integration (Pinecone/Qdrant)
- Background worker system (BullMQ)

## 📦 Workspace Structure

```
chat2ai/
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── auth/           # Authentication module
│   │   │   ├── organizations/  # Organizations module
│   │   │   ├── admin/          # Admin module
│   │   │   ├── entities/       # TypeORM entities
│   │   │   ├── dto/            # Data transfer objects
│   │   │   ├── common/         # Shared middleware
│   │   │   ├── config/         # Database config
│   │   │   ├── scripts/        # Seed scripts
│   │   │   ├── app.module.ts   # Root module
│   │   │   └── main.ts         # Entry point
│   │   └── package.json
│   └── web/
│       ├── src/
│       │   ├── app/
│       │   │   ├── login/      # Login page
│       │   │   ├── admin/      # Admin pages
│       │   │   └── layout.tsx  # Root layout
│       │   ├── components/     # Shared components
│       │   └── lib/            # API client
│       └── package.json
└── packages/
    └── types/
        └── src/
            └── index.ts        # Shared TypeScript types
```

## 🔮 Next Steps (Roadmap)

### Phase 2: Onboarding Module
- WhatsApp Cloud API webhook integration
- Knowledge source upload (URLs/files)
- Document parsing and embedding pipeline
- API schema import and intent mapping
- Agent invitation and role management

### Phase 3: AI Suggestion Engine
- RAG pipeline with vector search
- Confidence scoring and thresholds
- API tool execution with safety constraints
- Response generation with brand tone

### Phase 4: Agent Front
- Real-time conversation inbox
- AI suggestions panel
- Task management system
- Analytics and KPIs

### Phase 5: Advanced Features
- BYOS (Bring Your Own Storage)
- Data residency enforcement
- Encrypted exports to Google Drive/S3
- Advanced analytics and reporting

## 🤝 Contributing

This is a monorepo managed with npm workspaces. To add dependencies:

```bash
# Add to API
npm install <package> --workspace=apps/api

# Add to Web
npm install <package> --workspace=apps/web

# Add to shared types
npm install <package> --workspace=packages/types
```

## 📄 License

Proprietary - Chat2AI Employee Augmentation System

---

**Built with ❤️ using NestJS + Next.js + TypeScript**
