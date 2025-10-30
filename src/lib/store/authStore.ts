import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthState } from '@/types/user'; // Assuming User and AuthState types are defined

/**
 * Zustand store for managing the global authentication state.
 * It persists the token and user ID in local storage for session management.
 */

// Define the shape of the store state
interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  
  // Actions
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  clearAuth: () => void;
}

// Initial state function to ensure persistence works correctly
const getInitialState = (): AuthStore => ({
  user: null,
  token: null,
  isAuthenticated: false,
  setUser: () => { /* placeholder */ },
  setToken: () => { /* placeholder */ },
  clearAuth: () => { /* placeholder */ },
});

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      ...getInitialState(),

      /**
       * Sets the user object in the store.
       * @param user The user object (name, email, etc.)
       */
      setUser: (user: User) => set({ user }),

      /**
       * Sets the authentication token and updates the isAuthenticated flag.
       * @param token The JWT or custom authentication token string.
       */
      setToken: (token: string) => set({ token, isAuthenticated: !!token }),

      /**
       * Clears all authentication state, effectively logging the user out.
       */
      clearAuth: () => set({ 
        user: null, 
        token: null, 
        isAuthenticated: false 
      }),
    }),
    {
      name: 'smartdesk-auth-storage', // Key for localStorage persistence
      partialize: (state) => ({ token: state.token }), // Only persist the token
    }
  )
);
