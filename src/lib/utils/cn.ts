import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines class names using clsx for conditional grouping and
 * twMerge for intelligently merging Tailwind classes without conflicts.
 * * @param inputs Array of class values
 * @returns A single merged class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
