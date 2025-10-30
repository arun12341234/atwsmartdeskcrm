import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Define routes that require authentication (everything under /dashboard).
 */
const DASHBOARD_ROUTES = ['/customers', '/conversations', '/analytics', '/workflows', '/settings'];

/**
 * Define routes that are publicly accessible or handle authentication.
 */
const AUTH_ROUTES = ['/', '/login', '/register'];

/**
 * The core middleware function runs on every request.
 */
export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Placeholder for the actual auth token (e.g., a cookie check)
  // In a real application, this token would be validated against a database or service.
  const authToken = request.cookies.get('crm-auth-token')?.value;

  // 1. Check if the user is attempting to access an authenticated route.
  const isDashboardRoute = DASHBOARD_ROUTES.some((route) => pathname.startsWith(route) || pathname === '/dashboard');

  if (isDashboardRoute) {
    if (!authToken) {
      // User is not authenticated, redirect to login
      const loginUrl = new URL('/login', request.nextUrl.origin);
      // Optional: Add a 'from' query parameter to redirect back after successful login
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
    // User is authenticated, allow request to proceed
    return NextResponse.next();
  }

  // 2. Check if the user is attempting to access an authentication route while already logged in.
  const isAuthRoute = AUTH_ROUTES.includes(pathname);

  if (isAuthRoute && authToken) {
    // User is logged in, redirect them to the default dashboard view (/customers)
    return NextResponse.redirect(new URL('/customers', request.nextUrl.origin));
  }

  // 3. For all other public or static requests, allow access
  return NextResponse.next();
}

/**
 * Configuration to specify which paths the middleware should run on.
 * It runs on all paths in the app except for static files, public assets, and Next.js internal paths.
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - API routes (`/api`)
     * - Static files and assets (`/_next/static`, `/favicon.ico`, etc.)
     * - Public assets (`/logo.svg`, etc.)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|logo.svg|manifest.json|robots.txt).*)',
  ],
};
