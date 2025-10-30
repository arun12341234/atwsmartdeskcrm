/**
 * Route configuration file. Centralizes application routes for easy referencing, 
 * modification, and building dynamic navigation elements.
 */

interface Route {
    path: string;
    name: string;
    protected: boolean;
    exact?: boolean;
}

export const ROUTE_PATHS = {
    // Public Routes
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    
    // Protected Dashboard Routes
    DASHBOARD_ROOT: '/dashboard',
    CUSTOMERS_LIST: '/customers',
    CUSTOMERS_NEW: '/customers/new',
    CUSTOMERS_DETAIL: (id: string) => `/customers/${id}`,
    CUSTOMERS_EDIT: (id: string) => `/customers/${id}/edit`,

    CONVERSATIONS_INBOX: '/conversations',
    CONVERSATIONS_DETAIL: (id: string) => `/conversations/${id}`,

    ANALYTICS_OVERVIEW: '/analytics',
    ANALYTICS_REPORTS: '/analytics/reports',
    ANALYTICS_CUSTOM: '/analytics/custom',

    WORKFLOWS_LIST: '/workflows',
    WORKFLOWS_BUILDER: '/workflows/builder',
    
    SETTINGS_ROOT: '/settings',
    SETTINGS_PROFILE: '/settings/profile',
    SETTINGS_TEAM: '/settings/team',
    SETTINGS_INTEGRATIONS: '/settings/integrations',
    SETTINGS_BILLING: '/settings/billing',

} as const;

/**
 * Array format for dynamic navigation/sidebar generation.
 * Used to build the main navigation components.
 */
export const MAIN_ROUTES: Route[] = [
    { path: ROUTE_PATHS.DASHBOARD_ROOT, name: 'Dashboard', protected: true, exact: true },
    { path: ROUTE_PATHS.CUSTOMERS_LIST, name: 'Customers', protected: true },
    { path: ROUTE_PATHS.CONVERSATIONS_INBOX, name: 'Conversations', protected: true },
    { path: ROUTE_PATHS.ANALYTICS_OVERVIEW, name: 'Analytics', protected: true },
    { path: ROUTE_PATHS.WORKFLOWS_LIST, name: 'Workflows', protected: true },
];

export const SETTINGS_ROUTES: Route[] = [
    { path: ROUTE_PATHS.SETTINGS_PROFILE, name: 'Profile', protected: true },
    { path: ROUTE_PATHS.SETTINGS_TEAM, name: 'Team', protected: true },
    { path: ROUTE_PATHS.SETTINGS_INTEGRATIONS, name: 'Integrations', protected: true },
    { path: ROUTE_PATHS.SETTINGS_BILLING, name: 'Billing', protected: true },
];
