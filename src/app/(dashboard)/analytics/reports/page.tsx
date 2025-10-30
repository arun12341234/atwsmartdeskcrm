'use client'; // This page is interactive (links/buttons)

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ArrowLeft, 
  BarChartHorizontal, 
  Users, 
  TrendingUp, 
  ChevronRight 
} from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';

// --- MOCK DATA (to be replaced by a reports config) ---
const mockReports = [
  {
    id: 'rep_001',
    title: 'Customer Acquisition Report',
    description: 'Tracks new customer signups by source and channel over time.',
    icon: Users,
    href: '/analytics/reports/customer-acquisition', // Placeholder link
  },
  {
    id: 'rep_002',
    title: 'Sales Performance by Agent',
    description: 'Compares sales metrics (deals closed, revenue) across all team members.',
    icon: TrendingUp,
    href: '/analytics/reports/sales-performance',
  },
  {
    id: 'rep_003',
    title: 'Conversation Channel Analysis',
    description: 'Breaks down conversation volume and sentiment by channel (Email, Chat).',
    icon: BarChartHorizontal,
    href: '/analytics/reports/channel-analysis',
  },
];
// --- END MOCK DATA ---


/**
 * Analytics Reports Page.
 * This route renders a list of pre-defined, clickable reports.
 */
export default function AnalyticsReportsPage() {

  return (
    <div className="space-y-6 p-4 md:p-6 max-w-5xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Standard Reports</h1>
          <p className="text-gray-500">
            View pre-built reports for common business metrics.
          </p>
        </div>
        <Link href={ROUTE_PATHS.ANALYTICS_OVERVIEW}>
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {mockReports.map((report) => (
          <Link href={report.href} key={report.id}>
            <Card className="hover:shadow-lg hover:border-blue-500 transition-all cursor-pointer group">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-50 rounded-full">
                    <report.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle>{report.title}</CardTitle>
                    <CardDescription>{report.description}</CardDescription>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

