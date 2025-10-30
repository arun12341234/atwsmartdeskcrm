import { useState, useEffect } from 'react';

/**
 * Custom hook to synchronize React state with Local Storage.
 * Ensures initial state is loaded from storage, and state changes are persisted.
 *
 * @param key The key under which the value is stored in localStorage.
 * @param initialValue The default value to use if nothing is found in storage.
 * @returns A tuple [storedValue, setValue].
 */
export const useLocalStorage = <T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] => {
  // Function to read the value from localStorage
  const readValue = (): T => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key “${key}”:`, error);
      return initialValue;
    }
  };

  // State to store the value, initialized by reading from localStorage
  const [storedValue, setStoredValue] = useState<T>(readValue);

  // Function to write the value to both state and localStorage
  const setValue = (value: T | ((val: T) => T)): void => {
    if (typeof window === 'undefined') {
      console.warn(`Attempted to set localStorage key “${key}” outside of a browser environment.`);
      return;
    }
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Update React state
      setStoredValue(valueToStore);

      // Persist to local storage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error writing to localStorage key “${key}”:`, error);
    }
  };

  // Ensure state is updated if localStorage changes in other tabs/windows
  useEffect(() => {
    const handleStorageChange = () => {
      setStoredValue(readValue());
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [key]);

  return [storedValue, setValue];
};
