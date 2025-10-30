import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface LoadingSpinnerProps {
  /**
   * Optional text to display below the spinner.
   */
  text?: string;
  /**
   * Sets the size of the spinner and text.
   * @default 'default'
   */
  size?: 'default' | 'large' | 'small';
  /**
   * If true, centers the spinner within its parent container.
   * @default true
   */
  fullscreen?: boolean;
}

/**
 * A reusable component for displaying a consistent loading indicator.
 * Used across the app for data fetching states.
 */
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  text,
  size = 'default',
  fullscreen = true,
}) => {
  const sizeClasses = {
    small: { icon: 'h-6 w-6', text: 'text-sm' },
    default: { icon: 'h-10 w-10', text: 'text-base' },
    large: { icon: 'h-16 w-16', text: 'text-lg' },
  };

  const containerClasses = fullscreen
    ? 'flex flex-col items-center justify-center min-h-[200px] h-full w-full'
    : 'flex flex-col items-center justify-center';

  return (
    <div className={cn(containerClasses, 'py-10')}>
      <Loader2
        className={cn(
          'animate-spin text-blue-600',
          sizeClasses[size].icon
        )}
      />
      {text && (
        <p className={cn('mt-4 text-gray-600', sizeClasses[size].text)}>
          {text}
        </p>
      )}
    </div>
  );
};

