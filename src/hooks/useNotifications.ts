import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

// Assuming the base Toast component takes these props for customization
interface ToastProps {
  id: string;
  title: string;
  description?: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'secondary';
  duration?: number; // Duration in milliseconds
}

// Define the shape of the store state
interface NotificationStore {
  toasts: ToastProps[];
  addToast: (toast: Omit<ToastProps, 'id'>) => void;
  removeToast: (id: string) => void;
}

/**
 * Zustand store for managing a global queue of toast notifications.
 * This is the central source of truth for toasts displayed via the UI component.
 */
export const useNotificationStore = create<NotificationStore>((set, get) => ({
  toasts: [],
  
  /**
   * Adds a new toast notification to the queue.
   */
  addToast: (toast) => {
    const newToast: ToastProps = {
      id: uuidv4(),
      duration: 5000, // Default duration
      variant: 'default',
      ...toast,
    };
    set((state) => ({ toasts: [...state.toasts, newToast] }));
    
    // Automatically remove the toast after its duration
    setTimeout(() => {
      get().removeToast(newToast.id);
    }, newToast.duration);
  },

  /**
   * Removes a toast notification from the queue by ID.
   */
  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },
}));


/**
 * Custom hook to interface with the notification store.
 * Provides easy access to dispatching toasts from any component or hook.
 */
export const useNotifications = () => {
  const { addToast, removeToast, toasts } = useNotificationStore();

  return {
    toasts,
    addToast,
    removeToast,
  };
};
