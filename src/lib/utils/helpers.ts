/**
 * Generic helper functions for common tasks across the application (e.g., array manipulation, unique IDs).
 */

// --- Unique ID Generation ---

/**
 * Generates a basic, non-cryptographic unique ID string.
 * This is primarily for unique keys in list rendering where true GUIDs aren't strictly required.
 * @returns A unique string.
 */
export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 9);
};


// --- Data Handling ---

/**
 * Performs a deep clone of an object or array.
 * Useful for scenarios where mutating state is explicitly forbidden (e.g., in Redux/Zustand state handlers).
 * @param obj The object or array to clone.
 * @returns A deep copy of the object.
 */
export const deepClone = <T>(obj: T): T => {
  // Simple check for primitive types
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  try {
    // Use structuredClone if available for robustness, otherwise fallback to JSON
    if (typeof structuredClone === 'function') {
        return structuredClone(obj);
    }
  } catch (e) {
      // structuredClone might fail on circular references, fall back to JSON.parse/stringify
  }
  
  // Fallback using JSON (cannot handle functions, dates, etc., but works for pure data objects)
  return JSON.parse(JSON.stringify(obj)) as T;
};


// --- Array/List Manipulation ---

/**
 * Returns a new array with the item removed based on a predicate function.
 * @param arr The array to modify.
 * @param predicate The function to test each element (returns true if the element should be removed).
 * @returns A new array without the matched element(s).
 */
export const removeByPredicate = <T>(arr: T[], predicate: (item: T) => boolean): T[] => {
  return arr.filter(item => !predicate(item));
};

/**
 * Finds a specific element in an array and returns its index.
 * @param arr The array to search.
 * @param predicate The function to test each element (returns true for the target element).
 * @returns The index of the found element, or -1 if not found.
 */
export const findIndex = <T>(arr: T[], predicate: (item: T) => boolean): number => {
    return arr.findIndex(predicate);
};


// --- Async Helpers ---

/**
 * Simple delay function for throttling or visual effect.
 * @param ms Milliseconds to wait.
 * @returns A Promise that resolves after the specified time.
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

We've completed the general Helpers utility. The next file is the **Constants Utility** (`src/lib/utils/constants.ts`), which is essential for centralizing magic strings and configuration values. Shall we implement that now?