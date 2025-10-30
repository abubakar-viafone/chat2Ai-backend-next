export type Role = 'admin' | 'agent' | 'viewer';

export type UserStatus = 'active' | 'inactive' | 'suspended';

export type StorageMode = 'managed' | 'byos' | 'mirror';

export interface Organization {
  id: string;
  name: string;
  domain: string;
  region: string;
  storagePolicy?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  orgId: string;
  email: string;
  role: Role;
  status: UserStatus;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  id: string;
  userId: string;
  refreshTokenHash: string;
  expiresAt: Date;
  createdAt: Date;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: Omit<User, 'passwordHash'>;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RefreshRequest {
  refreshToken: string;
}

export interface CreateOrganizationRequest {
  name: string;
  domain: string;
  region: string;
  storagePolicy?: Record<string, any>;
}

export interface AdminOverviewResponse {
  totalOrganizations: number;
  totalAgents: number;
  conversationsToday: number;
  aiAcceptanceRate: number;
  avgResponseTime: number;
  activeConversations: number;
}

export interface Conversation {
  id: string;
  orgId: string;
  userPhone: string;
  assignedTo?: string;
  status: 'open' | 'closed' | 'archived';
  lastMessageAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  conversationId: string;
  orgId: string;
  direction: 'inbound' | 'outbound';
  senderType: 'user' | 'agent' | 'ai';
  body: string;
  bodyType: 'text' | 'image' | 'document' | 'template';
  meta?: Record<string, any>;
  tsUtc: Date;
}

export interface Suggestion {
  id: string;
  conversationId: string;
  orgId: string;
  aiText: string;
  confidence: number;
  sources?: any[];
  createdAt: Date;
  acceptedBy?: string;
}

export interface Task {
  id: string;
  orgId: string;
  assignedTo: string;
  title: string;
  dueAt: Date;
  status: 'open' | 'done' | 'snoozed';
  priority: 'low' | 'med' | 'high';
  conversationId?: string;
  createdAt: Date;
  updatedAt: Date;
}
