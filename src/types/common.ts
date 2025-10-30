/**
 * Defines general, reusable TypeScript interfaces used across multiple domains
 * and utility files in the application (e.g., pagination data, simple lookups).
 */

// --- General API Response Structures ---
// NOTE: PaginatedResponse is now defined in 'api.ts' to avoid ambiguity.

/**
 * Defines a simple structure for a key-value or ID-label pair.
 */
export interface KeyValue<T = string | number> {
  id: T;
  label: string;
}

// --- Status and Feedback ---

/**
 * Defines the structure for a general application alert or notification message.
 */
export interface AppMessage {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  details?: string;
}

// --- Component Props ---

/**
 * Defines standard props often required for components that render children.
 */
export interface ChildrenProps {
  children: React.ReactNode;
}

/**
 * Defines standard props for components that handle loading states.
 */
export interface LoadingProps {
  isLoading: boolean;
}

/**
 * Defines the structure for an external integration service.
 */
export interface Integration {
  id: string;
  name: string;
  description: string;
  logoUrl: string;
  status: 'connected' | 'not_connected' | 'error';
}

