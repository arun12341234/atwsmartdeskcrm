'use client'; // Required for client-side hooks (useState, useRouter)

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth'; // The hook we implemented
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Loader2, LogIn } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';

/**
 * Login page component, now fully integrated with the useAuth hook
 * to handle authentication state and API calls.
 */
export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error } = useAuth(); // Use the hook

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  /**
   * Handles the form submission by calling the login function from the useAuth hook.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      // Basic local validation
      return;
    }

    try {
      // Call the login function from the hook
      const success = await login(email, password);

      if (success) {
        // Redirect to the main dashboard on successful login
        router.push(ROUTE_PATHS.DASHBOARD_ROOT);
      }
    } catch (err) {
      // Error is already handled and set in the useAuth hook's state
      // We just need to prevent the form from breaking
      console.error('Login attempt failed:', err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
          <CardDescription>
            Sign in to your SmartDesk CRM account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Display login error from the hook */}
            {error && (
              <div className="p-3 text-sm text-center bg-red-50 text-red-700 border border-red-200 rounded-lg">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email</label>
              <Input
                id="email"
                type="email"
                placeholder="john.doe@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium">Password</label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link href={ROUTE_PATHS.REGISTER} className="font-medium text-blue-600 hover:underline">
              Sign Up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

