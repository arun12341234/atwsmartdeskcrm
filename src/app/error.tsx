'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RotateCcw } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Global error boundary for handling runtime errors in the application.
 * This component is used by the Next.js App Router.
 */
const Error: React.FC<ErrorProps> = ({ error, reset }) => {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Client-side Global Error:', error);
  }, [error]);

  // Type assertion for safe display of error message
  const fallbackError = error as Error;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <Card className="w-full max-w-lg shadow-xl border-t-4 border-red-500">
        <CardHeader>
          <CardTitle className="text-2xl text-red-700 flex items-center">
            <RotateCcw className="w-6 h-6 mr-3 animate-spin-slow" />
            Application Error
          </CardTitle>
          <CardDescription>
            Something went unexpectedly wrong. We've logged the issue.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <h3 className="font-medium text-red-600 mb-1">Error Details:</h3>
            <p className="text-sm font-mono text-red-800 break-words">
              {fallbackError.name}: {fallbackError.message}
            </p>
          </div>

          <Button onClick={() => reset()} className="w-full bg-red-600 hover:bg-red-700">
            <RotateCcw className="w-4 h-4 mr-2" />
            Try Reloading the Application
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Error;