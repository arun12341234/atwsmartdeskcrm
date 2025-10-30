import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { cn } from '@/lib/utils/cn';
import { siteConfig } from '@/config/site';

// Setup the Inter font
const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter' 
});

/**
 * Root metadata for the application.
 */
export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  icons: {
    icon: '/favicon.ico',
  },
};

/**
 * Root layout component.
 * This wraps every page in the application.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-white font-sans text-gray-900 antialiased',
          inter.variable
        )}
      >
        {/* Main application content */}
        {children}
      </body>
    </html>
  );
}