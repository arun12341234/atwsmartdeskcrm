import { useAuthStore } from '@/lib/store/authStore';
import { useMemo } from 'react';

// Define the required permission keys
type PermissionKey = 
  | 'customers:read'
  | 'customers:write'
  | 'conversations:admin'
  | 'workflows:create'
  | 'analytics:export'
  | 'settings:team:manage';

// Define the list of permissions associated with roles (This would be loaded from src/config/permissions.ts)
const ROLE_PERMISSIONS: Record<string, PermissionKey[]> = {
  admin: [
    'customers:read', 
    'customers:write', 
    'conversations:admin', 
    'workflows:create', 
    'analytics:export', 
    'settings:team:manage'
  ],
  manager: [
    'customers:read', 
    'customers:write', 
    'conversations:admin', 
    'workflows:create', 
    'analytics:export'
  ],
  agent: [
    'customers:read', 
    'conversations:admin' // Can view and manage own conversations
  ],
  viewer: [
    'customers:read', 
    'analytics:export'
  ],
};


/**
 * Custom hook to check if the current authenticated user has the necessary permission(s).
 * This centralizes all RBAC logic in the frontend.
 * * NOTE: Frontend permissions are for UI control only; the Backend must always enforce security.
 *
 * @param requiredPermission The specific permission key or an array of keys required.
 * @returns A function to check permissions, or a boolean if only one permission is required.
 */
export const usePermissions = () => {
  const { user } = useAuthStore();
  
  // Determine the user's available permissions based on their role
  const availablePermissions = useMemo<PermissionKey[]>(() => {
    if (!user || !user.role) return [];
    
    // Look up the permissions based on the user's role string
    const permissions = ROLE_PERMISSIONS[user.role.toLowerCase()];
    return permissions || [];
  }, [user]);


  /**
   * Checks if the user has a single required permission.
   */
  const checkPermission = useCallback((requiredPermission: PermissionKey | PermissionKey[]): boolean => {
    if (!requiredPermission) return true; // No permission required is always allowed

    const permissionsToCheck = Array.isArray(requiredPermission)
      ? requiredPermission
      : [requiredPermission];

    // Check if ALL required permissions are present in the user's available permissions
    return permissionsToCheck.every(perm => 
      availablePermissions.includes(perm)
    );
  }, [availablePermissions]);

  
  return {
    userRole: user?.role || 'guest',
    checkPermission,
    availablePermissions
  };
};
