'use client'; // This component must be a client component

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackMessage?: string;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * Reusable local Error Boundary component.
 * Wraps individual components (widgets, charts) to prevent a
 * single component failure from crashing the entire page route.
 */
class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error: error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // You can also log the error to an error reporting service
    console.error('Local Error Boundary caught an error:', error, errorInfo);
  }

  private handleReset = () => {
    // Reset the error state
    this.setState({ hasError: false, error: undefined });
    // In a real app, you might need to trigger a data re-fetch here
  };

  public render() {
    if (this.state.hasError) {
      // Render fallback UI
      return (
        <Card className="border-red-500 border-2">
          <CardHeader>
            <CardTitle className="text-red-600 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Component Error
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-gray-700">
              {this.props.fallbackMessage || 'This section failed to load.'}
            </p>
            {this.state.error && (
              <p className="text-xs font-mono text-red-500 bg-red-50 p-2 rounded">
                {this.state.error.name}: {this.state.error.message}
              </p>
            )}
            <Button variant="outline" size="sm" onClick={this.handleReset}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      );
    }

    // Render children if no error
    return this.props.children;
  }
}

export { ErrorBoundary };

