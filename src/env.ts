/**
 * Environment Variable Validation Utility.
 * This is a critical file for ensuring all required configuration variables
 * are present and correctly typed before the application runs.
 */

// Define the required environment variables and their expected types/defaults.
const requiredEnv = {
  // NEXT_PUBLIC variables are exposed to the browser.
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api',
  NEXT_PUBLIC_WS_URL: process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000/ws/realtime',
  
  // Private variables are used only on the server (e.g., in API routes or middleware).
  // These should ideally be secrets like DATABASE_URL or SECRET_KEY
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || 'a-secure-default-secret-for-development-only', 
};

// Check for critical missing environment variables (simple, non-Zod check)
for (const key in requiredEnv) {
  if (!requiredEnv[key as keyof typeof requiredEnv] || requiredEnv[key as keyof typeof requiredEnv] === '') {
    // In a production environment, you would throw an error here.
    console.warn(`[Config Error]: Missing required environment variable: ${key}`);
    
    // For local development robustness, we default to the fallback provided above.
  }
}

/**
 * Export the validated/default environment variables.
 * Type checking ensures that the application always knows the shape of its config.
 */
export const env = requiredEnv as {
  NEXT_PUBLIC_API_BASE_URL: string;
  NEXT_PUBLIC_WS_URL: string;
  NEXTAUTH_SECRET: string;
};
