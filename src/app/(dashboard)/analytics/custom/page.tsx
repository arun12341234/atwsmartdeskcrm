'use client'; // This page renders the ReportBuilder client component

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ReportBuilder } from '@/components/analytics/ReportBuilder';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';

/**
 * Analytics Custom Reports Page.
 * This route renders the ReportBuilder component, allowing users
 * to create and save their own reports.
 */
export default function AnalyticsCustomReportsPage() {

  return (
    <div className="space-y-6 p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center">
            <SlidersHorizontal className="mr-3 h-8 w-8" />
            Custom Report Builder
          </h1>
          <p className="text-gray-500">
            Create a new report by selecting metrics, dimensions, and filters.
          </p>
        </div>
        <Link href={ROUTE_PATHS.ANALYTICS_OVERVIEW}>
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>
      </div>

      {/* Main Content Area: Report Builder Component */}
      <div className="mt-6">
        {/* The ReportBuilder component contains all the logic */}
        <ReportBuilder />
      </div>
    </div>
  );
}

