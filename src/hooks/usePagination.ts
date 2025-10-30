import { useState, useMemo, useCallback } from 'react';

/**
 * Custom hook to manage pagination state and logic.
 * Can be used for purely client-side pagination or to manage server-side page requests.
 *
 * @param totalItems The total count of items available (required for server-side logic).
 * @param itemsPerPage The number of items to display on each page.
 * @returns Object containing current page data, metadata, and navigation functions.
 */
export const usePagination = (totalItems: number, itemsPerPage: number = 10) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate the total number of pages
  const totalPages = useMemo(() => {
    if (totalItems === 0) return 1;
    return Math.ceil(totalItems / itemsPerPage);
  }, [totalItems, itemsPerPage]);

  // Navigation functions
  const goToPage = useCallback((page: number) => {
    const pageNum = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(pageNum);
  }, [totalPages]);

  const nextPage = useCallback(() => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  }, [currentPage, totalPages]);

  const prevPage = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  }, [currentPage]);
  
  // Reset function
  const reset = useCallback(() => setCurrentPage(1), []);

  // Calculate start and end indices for client-side slicing (if needed)
  const startIndex = useMemo(() => (currentPage - 1) * itemsPerPage, [currentPage, itemsPerPage]);
  const endIndex = useMemo(() => Math.min(startIndex + itemsPerPage, totalItems), [startIndex, itemsPerPage, totalItems]);
  
  // Array of page numbers to display for the pagination controls
  const pageNumbers = useMemo(() => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }, [totalPages]);


  return {
    // Current State
    currentPage,
    totalPages,
    
    // Client-side indices
    startIndex,
    endIndex,
    
    // Navigation
    goToPage,
    nextPage,
    prevPage,
    reset,
    
    // Metadata for UI
    canGoNext: currentPage < totalPages,
    canGoPrev: currentPage > 1,
    pageNumbers,
  };
};
