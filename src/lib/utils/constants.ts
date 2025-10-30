/**
 * Centralized constant values used throughout the SmartDesk CRM application.
 * Prevents hardcoding and improves maintainability.
 */

// --- Application Details ---
export const APP_NAME = "SmartDesk CRM";
export const APP_VERSION = "1.0.0";
export const SUPPORT_EMAIL = "support@smartdesk.com";
export const API_BASE_URL = "http://localhost:8000/api"; // Matches the backend Flask setup

// --- UI/UX Defaults ---
export const DEBOUNCE_TIME_MS = 500; // Default debounce delay for search inputs
export const ITEMS_PER_PAGE_DEFAULT = 20; // Default limit for paginated lists
export const MAX_FILE_UPLOAD_SIZE_MB = 10;
export const MAX_NOTE_LENGTH = 500;

// --- User Roles (Matching Backend Roles) ---
export const USER_ROLE = {
    ADMIN: 'admin',
    MANAGER: 'manager',
    AGENT: 'agent',
    VIEWER: 'viewer',
} as const;

// --- Conversation Channels ---
export const CHANNELS = [
    { key: 'email', label: 'Email' },
    { key: 'chat', label: 'Live Chat' },
    { key: 'phone', label: 'Phone' },
    { key: 'social', label: 'Social Media' },
] as const;

// --- Health Score Tiers ---
export const HEALTH_TIERS = {
    GREAT: 80, // Score >= 80 is great
    GOOD: 60,  // Score >= 60 is good
    POOR: 30,  // Score < 30 is poor
} as const;

// --- Default Navigation Structure (Used by Sidebar and MobileNav) ---
export const MAIN_NAV_ITEMS = [
    { name: 'Dashboard', href: '/', icon: 'Home' }, // Home icon placeholder
    { name: 'Customers', href: '/customers', icon: 'Users' }, // Users icon placeholder
    { name: 'Conversations', href: '/conversations', icon: 'MessageSquare' }, // MessageSquare icon placeholder
    { name: 'Analytics', href: '/analytics', icon: 'BarChart3' }, // BarChart3 icon placeholder
    { name: 'Workflows', href: '/workflows', icon: 'Workflow' }, // Workflow icon placeholder
] as const;

We have completed the essential utility files. The next files are the **Configuration Files** (`src/config/`) which define high-level application settings.

Shall we implement the **Site Configuration** file, `src/config/site.ts`, now?