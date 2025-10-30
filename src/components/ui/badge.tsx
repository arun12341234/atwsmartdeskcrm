import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn'; // Class name merger utility

/**
 * Defines the different visual styles for the badge component.
 */
const badgeVariants = cva(
  // Base styles (FIX: Wrapped in an array)
  [
    'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
    'focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2',
  ],
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-blue-600 text-white shadow hover:bg-blue-600/80',
        secondary:
          'border-transparent bg-gray-100 text-gray-900 hover:bg-gray-100/80',
        destructive:
          'border-transparent bg-red-600 text-white shadow hover:bg-red-600/80',
        success:
          'border-transparent bg-green-600 text-white shadow hover:bg-green-600/80',
        warning:
          'border-transparent bg-yellow-500 text-black shadow hover:bg-yellow-500/80',
        outline: 'text-gray-900',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

/**
 * Defines the props for the Badge component.
 * It extends standard HTML attributes and CVA variants.
 */
export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

/**
 * The reusable Badge component.
 */
function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

