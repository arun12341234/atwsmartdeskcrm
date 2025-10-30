/**
 * Utility functions for formatting dates, numbers, currency, and text strings.
 * Ensures consistent presentation across the SmartDesk CRM application.
 */

// --- Currency and Numbers ---

/**
 * Formats a number as USD currency.
 * @param amount The numerical value.
 * @returns Formatted currency string (e.g., "$1,234.56").
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Formats a number with commas for thousands.
 * @param num The numerical value.
 * @returns Formatted number string (e.g., "1,234,567").
 */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};

/**
 * Formats a number as a percentage.
 * @param num The numerical value (0 to 1, or 0 to 100).
 * @param precision Number of decimal places.
 * @returns Formatted percentage string (e.g., "15.5%").
 */
export const formatPercentage = (num: number, precision: number = 1): string => {
    // Check if the number is already scaled to 0-100
    const value = num > 1 ? num : num * 100;

    return new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: precision,
        maximumFractionDigits: precision,
    }).format(value / 100); // Format expects a number between 0 and 1
};


// --- Dates and Time ---

/**
 * Formats an ISO date string into a readable date and time format.
 * @param isoString The ISO date string.
 * @returns Formatted date string (e.g., "Jan 15, 2025, 10:30 AM").
 */
export const formatDateTime = (isoString: string): string => {
  if (!isoString) return 'N/A';
  return new Date(isoString).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

/**
 * Formats an ISO date string into a short date (e.g., "1/15/2025").
 * @param isoString The ISO date string.
 */
export const formatDateShort = (isoString: string): string => {
  if (!isoString) return 'N/A';
  return new Date(isoString).toLocaleDateString('en-US');
};


// --- Text ---

/**
 * Capitalizes the first letter of a string.
 * @param str The input string.
 * @returns Capitalized string.
 */
export const capitalize = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Truncates a string to a maximum length and adds ellipses.
 * @param str The input string.
 * @param maxLen The maximum length before truncation.
 * @returns Truncated string.
 */
export const truncateText = (str: string, maxLen: number): string => {
  if (!str) return '';
  return str.length > maxLen ? str.substring(0, maxLen) + '...' : str;
};

We've completed the Formatters utility. The next file is the **Validators Utility** (`src/lib/utils/validators.ts`), which is essential for form handling. Shall we implement that now?