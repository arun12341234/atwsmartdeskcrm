import { useState, useEffect, useRef, useCallback } from 'react';

// Defines the properties and methods returned by the hook
interface InfiniteScrollHook<T> {
  data: T[];
  isLoading: boolean;
  canLoadMore: boolean;
  loadMore: () => void;
  reset: () => void;
  // Ref to attach to the scroll container or list element
  ref: React.RefObject<HTMLDivElement | null>;
}

/**
 * Custom hook to implement infinite scrolling logic.
 * It manages pagination state and uses the Intersection Observer API
 * to detect when the user hits the bottom of the list.
 *
 * @param fetcher A function that asynchronously fetches a new page of data.
 * @param initialData The initial list of data to start with.
 * @param initialCanLoadMore Flag indicating if more data is available initially.
 */
export const useInfiniteScroll = <T>(
  fetcher: (page: number) => Promise<T[]>,
  initialData: T[] = [],
  initialCanLoadMore: boolean = true
): InfiniteScrollHook<T> => {
  const [data, setData] = useState<T[]>(initialData);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [canLoadMore, setCanLoadMore] = useState(initialCanLoadMore);
  
  // Ref for the element we attach the Intersection Observer to (usually the last item)
  const ref = useRef<HTMLDivElement | null>(null);

  // Load More Function
  const loadMore = useCallback(async () => {
    if (isLoading || !canLoadMore) return;

    setIsLoading(true);
    try {
      // Fetch the next page (page + 1)
      const newData = await fetcher(page + 1);

      if (newData.length > 0) {
        setData((prevData) => [...prevData, ...newData]);
        setPage((prevPage) => prevPage + 1);
      } else {
        // Stop loading if the API returns an empty array
        setCanLoadMore(false);
      }
    } catch (error) {
      console.error("Infinite scroll failed to fetch data:", error);
      setCanLoadMore(false); // Disable further attempts on error
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, canLoadMore, page, fetcher]);

  // Reset Function
  const reset = useCallback(() => {
    setData(initialData);
    setPage(1);
    setCanLoadMore(initialCanLoadMore);
  }, [initialData, initialCanLoadMore]);

  // Intersection Observer Effect
  useEffect(() => {
    if (!ref.current || !canLoadMore || isLoading) return;

    // Use a small sentinel div at the bottom of the list
    const observer = new IntersectionObserver(
      (entries) => {
        // If the sentinel is intersecting (visible), call loadMore
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      {
        rootMargin: '100px', // Start loading when 100px from the bottom
      }
    );

    // Start observing the target element
    observer.observe(ref.current);

    // Cleanup Observer
    return () => {
      observer.disconnect();
    };
  }, [ref, canLoadMore, isLoading, loadMore]);

  return {
    data,
    isLoading,
    canLoadMore,
    loadMore,
    reset,
    ref,
  };
};

