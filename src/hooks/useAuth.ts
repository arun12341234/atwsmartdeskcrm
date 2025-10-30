import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import * as AuthApi from '@/lib/api/auth';
import { useAuthStore } from '@/lib/store/authStore';
import { ROUTE_PATHS } from '@/config/routes';
import { AuthResponse } from '@/types/user';

/**
 * Custom hook to manage all authentication-related logic.
 * Handles login, logout, and session state.
 */
export const useAuth = () => {
  const router = useRouter();
  
  // Get state and actions from the Zustand store
  const { 
    isAuthenticated, 
    user, 
    token, 
    setToken, 
    setUser, 
    clearAuth 
  } = useAuthStore();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Handles the login API call.
   * @param email The user's email.
   * @param password The user's password.
   * @returns True on success, false on failure.
   */
  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    try {
      // 1. Call the API client method
      const response = await AuthApi.login(email, password);
      const authData: AuthResponse = response.data;
      
      // 2. Set the token and user in the global store
      setToken(authData.token);
      setUser(authData.user);
      
      // 3. Configure the API client to use this token for all future requests
      AuthApi.setAuthHeader(authData.token);
      
      setIsLoading(false);
      return true;

    } catch (err: any) {
      console.error("Login failed:", err);
      // Use a user-friendly error message from the backend if available
      const message = err.response?.data?.error || 'Invalid email or password.';
      setError(message);
      setIsLoading(false);
      return false;
    }
  }, [setToken, setUser]);

  /**
   * Handles user logout.
   */
  const logout = useCallback(() => {
    // 1. Clear the global store
    clearAuth();
    
    // 2. Clear the token from the API client
    AuthApi.setAuthHeader(null);
    
    // 3. Redirect to the login page
    router.push(ROUTE_PATHS.LOGIN);
  }, [clearAuth, router]);

  return {
    // State
    isAuthenticated,
    user,
    token,
    isLoading,
    error,
    
    // Actions
    login,
    logout,
  };
};