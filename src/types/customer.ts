/**
 * Defines the TypeScript interfaces for the Customer domain.
 */

export type CustomerHealthStatus = 'great' | 'good' | 'poor' | 'unknown';

/**
 * Defines the structure for a customer as seen in the main list.
 * This is a lightweight summary.
 */
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  avatarUrl?: string;
  lastActivity: string; // ISO date string
  healthScore: number; // 0-100
  tags: string[];
}

/**
 * Defines the full data structure for a single customer profile.
 * This extends the base Customer interface with more detailed information.
 */
export interface CustomerDetail extends Customer {
  address: string;
  notes: string;
  creationDate: string; // ISO date string
  
  // Example of associated data
  totalRevenue: number;
  conversationIds: string[];
  recentActivity: ActivityLog[];
}

/**
 * Defines a single activity log entry for the customer timeline.
 */
export interface ActivityLog {
  id: string;
  type: 'note' | 'email' | 'call' | 'meeting' | 'system';
  timestamp: string; // ISO date string
  content: string;
  agentId: string;
}

/**
 * Defines the data structure used by the CustomerForm component
 * for creating or updating a customer.
 */
export interface CustomerFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  notes: string;
  tags?: string[];
  healthScore?: number;
}

