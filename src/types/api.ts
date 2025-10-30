/**
 * Defines generic, reusable type structures for API responses.
 */

/**
 * A generic success response for simple mutations (Create, Update, Delete)
 * that don't need to return a full object.
 */
export interface ApiSuccessResponse {
  success: boolean;
  message: string;
}

/**
 * A generic error response structure from the API.
 */
export interface ApiErrorResponse {
  error: string; // User-friendly error message
  details?: Record<string, any>; // Optional validation errors or details
}

/**
 * A standard paginated response structure.
 * T is the type of the data items (e.g., Customer, Conversation).
 */
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
  };
}

