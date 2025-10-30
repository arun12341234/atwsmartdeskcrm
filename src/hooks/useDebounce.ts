import { useState, useEffect } from 'react';

/**
 * Custom hook to debounce a value.
 *
 * This hook is crucial for optimizing performance in search fields, form inputs,
 * and any scenario where an action (like an API call) shouldn't be executed
 * immediately on every keystroke.
 *
 * @param value The value to debounce (e.g., input state).
 * @param delay The delay in milliseconds after which the value should update.
 * @returns The debounced value.
 */
export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Set up a timer to update the debounced value after the delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup function: This is called if the value changes (re-runs the effect)
    // or if the component unmounts. It cancels the previous timeout, ensuring
    // the debounced value is only set once the delay is complete without interruption.
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Re-run effect if value or delay changes

  return debouncedValue;
};

