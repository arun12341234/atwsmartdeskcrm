import { PermissionKey } from '@/config/permissions';

/**
 * Defines the structure for the User object, typically returned upon login.
 * This object contains core user data and authorization information.
 */
export interface User {
  id: string;
  email: string;
  name: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'manager' | 'agent' | 'viewer' | string; // Matches roles in permissions.ts
  avatarUrl?: string;
  lastLogin: string; // ISO date string
}

/**
 * Defines the structure for the payload returned after a successful login API call.
 */
export interface AuthResponse {
  user: User;
  token: string; // JWT or custom auth token
  expiresIn: number; // Token expiration time in seconds
}

/**
 * Defines the state managed by the useAuthStore.
 */
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

