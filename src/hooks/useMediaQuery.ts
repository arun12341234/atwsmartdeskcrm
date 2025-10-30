import { useState, useEffect } from 'react';

/**
 * Custom hook to subscribe to media query changes (e.g., screen size).
 * Useful for handling complex component-level responsiveness that goes beyond CSS alone.
 *
 * @param query The media query string (e.g., '(min-width: 768px)' for Tailwind's md breakpoint).
 * @returns A boolean indicating whether the media query is currently matched.
 */
export const useMediaQuery = (query: string): boolean => {
  // Function to get the current match state
  const getMatches = (query: string): boolean => {
    // Prevents issues during server-side rendering (SSR)
    if (typeof window === 'undefined') {
      return false;
    }
    return window.matchMedia(query).matches;
  };

  const [matches, setMatches] = useState<boolean>(getMatches(query));

  function handleChange() {
    setMatches(getMatches(query));
  }

  useEffect(() => {
    // If running server-side, do nothing
    if (typeof window === 'undefined') {
      return;
    }

    const matchMedia = window.matchMedia(query);

    // Initial check (useful for Safari, which doesn't fire events on initial load)
    handleChange();

    // Listen for changes
    if (matchMedia.addListener) {
      matchMedia.addListener(handleChange);
    } else {
      matchMedia.addEventListener('change', handleChange);
    }

    return () => {
      // Cleanup listener
      if (matchMedia.removeListener) {
        matchMedia.removeListener(handleChange);
      } else {
        matchMedia.removeEventListener('change', handleChange);
      }
    };
  }, [query]); // Re-run effect if the query string changes

  return matches;
};

// Example usage of common Tailwind breakpoints:
// export const useIsMobile = () => useMediaQuery('(max-width: 639px)'); // sm
// export const useIsTablet = () => useMediaQuery('(min-width: 768px) and (max-width: 1023px)'); // md
