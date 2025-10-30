/**
 * Utility functions for validating common data inputs (e.g., forms, configurations).
 * Centralizes validation logic for consistency across the SmartDesk CRM.
 */

// Basic regex patterns
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Requires at least one uppercase, one lowercase, one digit, one special character, and minimum 8 characters
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const PHONE_REGEX = /^\+?(\d{1,3})?[-.\s]?(\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4})$/;


// --- Basic Field Validators ---

/**
 * Checks if a string value is present (not null, undefined, or empty string).
 * @param value The value to check.
 * @returns True if the value is present.
 */
export const isRequired = (value: string | number | null | undefined): boolean => {
  if (value === null || typeof value === 'undefined') {
    return false;
  }
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return true;
};

/**
 * Validates a string against a common email format regex.
 * @param email The string to validate.
 * @returns True if the string is a valid email format.
 */
export const isValidEmail = (email: string): boolean => {
  return EMAIL_REGEX.test(email.toLowerCase());
};

/**
 * Validates a string against a basic phone number format regex.
 * @param phone The string to validate.
 * @returns True if the string is a valid phone number format.
 */
export const isValidPhone = (phone: string): boolean => {
  if (!phone) return true; // Phone is often optional
  return PHONE_REGEX.test(phone);
};

// --- Security Validators ---

/**
 * Checks if a password meets minimum complexity requirements.
 * Requires: min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char.
 * @param password The string to validate.
 * @returns True if the password meets complexity requirements.
 */
export const isPasswordComplex = (password: string): boolean => {
  if (!password || password.length < 8) return false;
  return PASSWORD_REGEX.test(password);
};

// --- Domain/Application Validators ---

/**
 * Checks if a numeric health score is within the valid CRM range (0 to 100).
 * @param score The numerical score.
 * @returns True if the score is between 0 and 100 inclusive.
 */
export const isValidHealthScore = (score: number): boolean => {
  return score >= 0 && score <= 100;
};

We've completed the Validators utility. The next file is the generic **Helpers Utility** (`src/lib/utils/helpers.ts`), which contains miscellaneous reusable functions. Shall we implement that now?