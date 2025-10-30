import React from 'react';
import { Button } from '@/components/ui/button';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface PaginationProps {
  /**
   * The current active page number (e.g., from usePagination).
   */
  currentPage: number;
  /**
   * The total number of pages (e.g., from usePagination).
   */
  totalPages: number;
  /**
   * Function to navigate to a specific page number.
   */
  goToPage: (page: number) => void;
  /**
   * Function to navigate to the next page.
   */
  nextPage: () => void;
  /**
   * Function to navigate to the previous page.
   */
  prevPage: () => void;
}

/**
 * A reusable UI component for rendering pagination controls.
 * Designed to work with the usePagination hook.
 */
export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  goToPage,
  nextPage,
  prevPage,
}) => {
  if (totalPages <= 1) {
    return null; // Don't render pagination if there's only one page
  }
  
  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  /**
   * Generates the page number buttons to display.
   * This logic ensures we don't show all 1000 pages, just a relevant window.
   */
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5; // Max buttons to show (e.g., 1, 2, 3, 4, 5)
    const ellipsis = -1; // Use -1 to represent '...'

    if (totalPages <= maxPagesToShow + 2) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Logic for many pages
      let start = Math.max(1, currentPage - 2);
      let end = Math.min(totalPages, currentPage + 2);

      if (currentPage < 4) {
        end = maxPagesToShow;
      }
      if (currentPage > totalPages - 3) {
        start = totalPages - maxPagesToShow + 1;
      }
      
      // Add '1' and '...' at the beginning if needed
      if (start > 1) {
        pages.push(1);
        if (start > 2) pages.push(ellipsis);
      }

      // Add the main page window
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      // Add '...' and 'N' at the end if needed
      if (end < totalPages) {
        if (end < totalPages - 1) pages.push(ellipsis);
        pages.push(totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-between space-x-2 py-4">
      {/* Page Info */}
      <span className="text-sm text-gray-600">
        Page {currentPage} of {totalPages}
      </span>
      
      {/* Navigation Controls */}
      <div className="flex items-center space-x-1">
        {/* First Page */}
        <Button
          variant="outline"
          size="icon"
          onClick={() => goToPage(1)}
          disabled={!canGoPrev}
        >
          <ChevronsLeft className="h-4 w-4" />
        </Button>
        {/* Previous Page */}
        <Button
          variant="outline"
          size="icon"
          onClick={prevPage}
          disabled={!canGoPrev}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        {/* Page Numbers */}
        {getPageNumbers().map((page, index) =>
          page === -1 ? (
            <span key={`ellipsis-${index}`} className="px-2 py-1 text-gray-500">
              ...
            </span>
          ) : (
            <Button
              key={page}
              variant={page === currentPage ? 'default' : 'outline'}
              size="icon"
              onClick={() => goToPage(page)}
              className={cn(page === currentPage && 'font-bold')}
            >
              {page}
            </Button>
          )
        )}
        
        {/* Next Page */}
        <Button
          variant="outline"
          size="icon"
          onClick={nextPage}
          disabled={!canGoNext}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        {/* Last Page */}
        <Button
          variant="outline"
          size="icon"
          onClick={() => goToPage(totalPages)}
          disabled={!canGoNext}
        >
          <ChevronsRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

