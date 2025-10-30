/**
 * Site configuration file. Centralizes metadata and core display information
 * used by the root layout, SEO, and application branding.
 */

export const siteConfig = {
    // Primary metadata
    name: "SmartDesk CRM",
    shortName: "SmartDesk",
    description: "The intelligent, next-generation CRM for modern customer management, powered by AI and automation.",
    url: "https://www.smartdesk.com", // Example URL

    // FIX: Asserting the type to string[] to resolve TypeScript error in layout.tsx
    keywords: ["CRM", "AI", "Automation", "Customer Service", "Sales"] as string[],

    // Branding and contact
    logoUrl: "/logo.svg",
    iconUrl: "/favicon.ico",
    
    // Social and external links
    links: {
        twitter: "https://twitter.com/smartdesk",
        github: "https://github.com/smartdesk-crm",
        documentation: "https://docs.smartdesk.com",
    },

    // User experience defaults
    defaultTheme: "light",
    locale: "en-US",
} as const;

export type SiteConfig = typeof siteConfig;
