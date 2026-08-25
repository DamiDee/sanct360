/**
 * IAM (Identity & Access Management) API Client
 * Mock implementation — swap functions for real fetch calls when backend is ready.
 * Mirrors: POST /auth/login, POST /auth/logout, GET /users/me
 */
import type { User } from '@/types'
import { mockDelaySuccess } from './_mockDelay'

// Mock user database for login
const MOCK_USERS: Array<User & { password: string }> = [
  {
    id: 'user-001',
    name: 'Emmanuel Adekoya',
    email: 'senior.pastor@gcc.org',
    password: 'pastor123',
    role: 'super_admin',
    organizationId: 'org-gcc-001',
    avatarUrl: 'https://ui-avatars.com/api/?name=Emmanuel+Adekoya&size=40&background=3B82F6&color=fff&bold=true',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-002',
    name: 'James Adegoke',
    email: 'pastor.james@gcc.org',
    password: 'pastor123',
    role: 'pastor_admin',
    organizationId: 'org-gcc-001',
    avatarUrl: 'https://ui-avatars.com/api/?name=James+Adegoke&size=40&background=10B981&color=fff&bold=true',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-003',
    name: 'Esther Danladi',
    email: 'esther.danladi@gcc.org',
    password: 'worker123',
    role: 'worker',
    organizationId: 'org-gcc-001',
    avatarUrl: 'https://ui-avatars.com/api/?name=Esther+Danladi&size=40&background=F59E0B&color=fff&bold=true',
    createdAt: '2024-01-01T00:00:00Z',
  },
]

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthResult {
  user: User
  token: string  // mock JWT placeholder
}

export async function login(credentials: LoginCredentials): Promise<AuthResult> {
  await mockDelaySuccess()
  const found = MOCK_USERS.find(
    u => u.email.toLowerCase() === credentials.email.toLowerCase() && u.password === credentials.password
  )
  if (!found) {
    throw new Error('Invalid email or password. Please check your credentials and try again.')
  }
  const { password: _, ...user } = found
  return {
    user,
    token: `mock_token_${user.id}_${Date.now()}`,
  }
}

export async function logout(): Promise<void> {
  await mockDelaySuccess()
  // In production: invalidate token on server
}

export async function getCurrentUser(token: string): Promise<User> {
  await mockDelaySuccess()
  // Extract user ID from mock token
  const userId = token.split('_')[2]
  const found = MOCK_USERS.find(u => u.id === userId)
  if (!found) throw new Error('Session expired. Please log in again.')
  const { password: _, ...user } = found
  return user
}

export const DEMO_CREDENTIALS = [
  { role: 'Super Admin', email: 'senior.pastor@gcc.org', password: 'pastor123' },
  { role: 'Pastor/Admin', email: 'pastor.james@gcc.org', password: 'pastor123' },
  { role: 'Worker', email: 'esther.danladi@gcc.org', password: 'worker123' },
]
