'use client'; // FIX: Added 'use client' to enable React hooks

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Added for navigation
import { UserPlus, Mail, Lock, User, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
// NOTE: Use of Card and useAuth from the standard architecture is often cleaner

// Registration page component
export default function RegisterPage() {
  const router = useRouter(); // Initialize router
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Placeholder for actual registration and API call
    console.log('Attempting registration with:', { name, email, password });
    
    // Simulate API call delay
    setTimeout(() => {
        setLoading(false);
        if (email.includes('error')) { // Simple simulated error
            setError('Registration failed. Email address may be taken.');
        } else {
            // Simulate successful registration and redirect to dashboard
            console.log('Registration successful! Redirecting...');
            router.push('/dashboard'); // Use actual dashboard route from ROUTE_PATHS
        }
    }, 2000); 
  };

  return (
    // Outer container wrapper (usually handled by the (auth) layout)
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-2xl border border-gray-200">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-blue-600 flex items-center justify-center gap-3">
                <UserPlus className="w-7 h-7" />
                Create Your SmartDesk Account
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Already have an account? <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">Sign in here</Link>
              </p>
            </div>

            {error && (
              <div className="p-3 text-sm text-center bg-red-50 text-red-700 border border-red-200 rounded-lg">
                {error}
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              
              {/* Name Field */}
              <div className="relative">
                <Input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Full Name"
                  className="pl-10 h-12"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>

              {/* Email Field */}
              <div className="relative">
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="Work Email address"
                  className="pl-10 h-12"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>

              {/* Password Field */}
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  placeholder="Password (min 8 characters)"
                  className="pl-10 h-12"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 text-lg mt-6"
              >
                {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                    'Get Started'
                )}
              </Button>
            </form>
          </div>
        {/* Footer is typically in the layout but included here for completeness */}
        <footer className="mt-10 text-sm text-gray-500">
          &copy; {new Date().getFullYear()} SmartDesk, Inc.
        </footer>
    </div>
  );
}
