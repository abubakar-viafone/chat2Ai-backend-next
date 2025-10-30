# Chat2AI - Employee Augmentation System

## Overview
Chat2AI is a multi-tenant employee augmentation platform that enhances customer-facing agents using AI, knowledge bases, and company APIs. Phase 1 focuses on WhatsApp as the primary communication channel.

## Architecture
- **Monorepo Structure**: apps/ (api, web) + packages/ (types, ui, sdk)
- **Backend**: NestJS with TypeORM, PostgreSQL, Redis, JWT authentication
- **Frontend**: Next.js 14+ with App Router, Tailwind CSS
- **Multi-tenancy**: org_id in all tables and request-scoped tenant resolution

## Current Phase: Step 1 - MVP Foundation
- Authentication (JWT with access/refresh tokens)
- Organization management
- Admin dashboard overview
- Database entities: User, Organization, Session

## Recent Changes
- 2025-10-30: Initial monorepo setup with NestJS backend and Next.js frontend
- 2025-10-30: PostgreSQL database integration configured

## Tech Stack
- NestJS (REST API)
- Next.js 14+ (App Router)
- TypeORM (PostgreSQL)
- Redis (sessions/cache)
- JWT authentication (HS256)
- Tailwind CSS

## Environment Variables
See .env.example for required configuration:
- DATABASE_URL, PGHOST, PGPORT, PGUSER, PGPASSWORD, PGDATABASE
- JWT_SECRET, REFRESH_SECRET
- REDIS_URL
- SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD
- SESSION_SECRET
