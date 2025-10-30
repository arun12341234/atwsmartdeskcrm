import * as React from 'react';
import { cn } from '@/lib/utils/cn'; // Class name merger utility

/**
 * Skeleton component.
 * Used as a placeholder to indicate a loading state.
 */
function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-md bg-gray-200', // Uses pulse animation
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };

