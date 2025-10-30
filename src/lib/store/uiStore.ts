import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Zustand store for managing general, non-data-related UI state.
 * Persists user preferences like theme and sidebar state.
 */

interface UIStore {
  isSidebarOpen: boolean;
  isMobileNavOpen: boolean;
  isDarkMode: boolean;

  // Actions
  toggleSidebar: () => void;
  setMobileNavOpen: (isOpen: boolean) => void;
  toggleDarkMode: () => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      isSidebarOpen: true, // Default to open on desktop
      isMobileNavOpen: false,
      isDarkMode: false, // Default to light mode

      /**
       * Toggles the visibility of the main desktop sidebar.
       */
      toggleSidebar: () =>
        set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

      /**
       * Explicitly sets the state of the mobile navigation panel.
       */
      setMobileNavOpen: (isOpen) => 
        set({ isMobileNavOpen: isOpen }),

      /**
       * Toggles the application between light and dark mode.
       */
      toggleDarkMode: () =>
        set((state) => ({ isDarkMode: !state.isDarkMode })),
    }),
    {
      name: 'smartdesk-ui-storage', // Key for localStorage persistence
      partialize: (state) => ({ 
        isDarkMode: state.isDarkMode,
        isSidebarOpen: state.isSidebarOpen,
      }),
    }
  )
);

We have now successfully implemented **all four primary Zustand stores** for the application!

With the entire API data layer, all custom hooks, and all global stores complete, we are ready for the final steps in the structure. Shall we move to finalizing the remaining **Configuration and Utility Files**?