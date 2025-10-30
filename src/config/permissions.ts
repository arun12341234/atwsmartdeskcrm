/**
 * Permissions configuration file. Defines the explicit list of capabilities
 * required for security checks and assigns them to user roles.
 * This is the source of truth for Role-Based Access Control (RBAC).
 */

// 1. Define all possible permission keys (capabilities) in the system
export type PermissionKey = 
  // Customers
  | 'customers:read'       // View customer list/detail
  | 'customers:write'      // Create/Edit customer data
  | 'customers:delete'     // Permanently delete a customer record
  
  // Conversations
  | 'conversations:read'   // View conversation inbox
  | 'conversations:write'  // Send messages/close threads
  | 'conversations:assign' // Reassign conversations to other agents
  
  // Analytics & Reporting
  | 'analytics:read'       // View standard reports
  | 'analytics:export'     // Export data from tables/reports
  | 'analytics:custom'     // Create custom reports

  // Workflows & Automation
  | 'workflows:read'       // View list of workflows
  | 'workflows:manage'     // Create, edit, activate, or delete workflows
  
  // Settings & Administration
  | 'settings:profile'     // Edit own user profile
  | 'settings:team:manage' // Add/remove users, change roles, manage permissions
  | 'settings:billing'     // Access billing and subscription data
  | 'settings:integrations'; // Manage external integrations

// 2. Define the roles and map them to the permissions
export const ROLE_PERMISSIONS: Record<string, PermissionKey[]> = {
  // Highest level access
  admin: [
    'customers:read', 'customers:write', 'customers:delete',
    'conversations:read', 'conversations:write', 'conversations:assign',
    'analytics:read', 'analytics:export', 'analytics:custom',
    'workflows:read', 'workflows:manage',
    'settings:profile', 'settings:team:manage', 'settings:billing', 'settings:integrations',
  ],
  
  // Mid-level management (sales/support manager)
  manager: [
    'customers:read', 'customers:write',
    'conversations:read', 'conversations:write', 'conversations:assign',
    'analytics:read', 'analytics:export',
    'workflows:read', 'workflows:manage',
    'settings:profile', 'settings:integrations',
  ],
  
  // Standard front-line agent
  agent: [
    'customers:read', 
    'conversations:read', 'conversations:write',
    'settings:profile',
  ],
  
  // Read-only user (e.g., executive or business analyst)
  viewer: [
    'customers:read', 
    'analytics:read', 'analytics:export',
    'settings:profile',
  ],
};
