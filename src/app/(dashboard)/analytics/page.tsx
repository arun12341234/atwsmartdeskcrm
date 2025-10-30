'use client'; // Required for client-side hooks (useState)

import React from 'react';
import { MetricCard } from '@/components/analytics/MetricCard';
import { BarChart } from '@/components/analytics/BarChart';
import { LineChart } from '@/components/analytics/LineChart';
import { PieChart } from '@/components/analytics/PieChart';
import { DateRangePicker } from '@/components/analytics/DateRangePicker';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, MessageSquare, DollarSign, Activity, BarChart3 } from 'lucide-react';
import { AnalyticsKPI } from '@/types/analytics';

// --- MOCK DATA (to be replaced by useAnalytics hook) ---
const mockKpiData: AnalyticsKPI[] = [
  { id: '1', title: 'Total Customers', value: '1,420', change: '+12.5%', icon: Users },
  { id: '2', title: 'New Conversations', value: '890', change: '+5.2%', icon: MessageSquare },
  { id: '3', title: 'Avg. Response Time', value: '1h 15m', change: '-3.1%', icon: Activity },
  { id: '4', title: 'Total Revenue', value: '$84,120', change: '+8.1%', icon: DollarSign },
];

const mockLineChartData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 4500 },
  { name: 'May', revenue: 6000 },
  { name: 'Jun', revenue: 5800 },
];

const mockBarChartData = [
  { name: 'Agent A', sales: 40 },
  { name: 'Agent B', sales: 30 },
  { name: 'Agent C', sales: 50 },
  { name: 'Agent D', sales: 25 },
];

const mockPieChartData = [
  { name: 'Email', value: 400 },
  { name: 'Live Chat', value: 300 },
  { name: 'Phone', value: 300 },
  { name: 'Social', value: 200 },
];
// --- END MOCK DATA ---


/**
 * Main Analytics Dashboard Page.
 * Displays KPI metric cards and charts.
 * NOTE: Currently uses MOCK DATA.
 */
export default function AnalyticsPage() {
  
  const handleDateChange = (range: { from: Date; to: Date }) => {
    console.log('Date range changed:', range);
    // In a real app, this would trigger a re-fetch via useAnalytics hook
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center">
            <BarChart3 className="mr-3 h-8 w-8" />
            Analytics Dashboard
          </h1>
          <p className="text-gray-500">
            Overview of your CRM performance and key metrics.
          </p>
        </div>
        <DateRangePicker onDateChange={handleDateChange} />
      </div>

      {/* 1. KPI Metric Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {mockKpiData.map((kpi) => (
          <MetricCard
            key={kpi.id}
            title={kpi.title}
            value={kpi.value}
            change={kpi.change}
            icon={kpi.icon}
          />
        ))}
      </div>

      {/* 2. Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Over Time (Line Chart) */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart data={mockLineChartData} dataKey="revenue" />
          </CardContent>
        </Card>
        
        {/* Sales by Agent (Bar Chart) */}
        <Card>
          <CardHeader>
            <CardTitle>Sales by Agent</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart data={mockBarChartData} dataKey="sales" />
          </CardContent>
        </Card>
        
        {/* Conversation Channels (Pie Chart) */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Conversation Channels</CardTitle>
          </CardHeader>
          <CardContent>
            <PieChart data={mockPieChartData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

