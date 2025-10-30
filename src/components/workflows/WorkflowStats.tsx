'use client'; // This is a client component

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MetricCard } from '@/components/analytics/MetricCard';
import { LineChart } from '@/components/analytics/LineChart';
import { Zap, CheckCircle, AlertTriangle, Clock } from 'lucide-react';
import { AnalyticsKPI, TimeSeriesDataPoint } from '@/types/analytics';

// --- MOCK DATA (to be replaced by useWorkflows hook) ---
const mockKpiData: AnalyticsKPI[] = [
  { id: '1', title: 'Total Runs (Last 30d)', value: '1,420', change: '+12.5%', icon: Zap },
  { id: '2', title: 'Success Rate (Last 30d)', value: '98.2%', change: '+0.1%', icon: CheckCircle },
  { id: '3', title: 'Total Errors (Last 30d)', value: '26', change: '+4.0%', icon: AlertTriangle },
  { id: '4', title: 'Avg. Run Time', value: '1.2s', change: '-0.2s', icon: Clock },
];

const mockRunHistory: TimeSeriesDataPoint[] = [
  { name: '10/01', runs: 50, errors: 2 },
  { name: '10/02', runs: 55, errors: 0 },
  { name: '10/03', runs: 48, errors: 1 },
  { name: '10/04', runs: 52, errors: 0 },
  { name: '10/05', runs: 60, errors: 3 },
  { name: '10/06', runs: 58, errors: 1 },
  { name: '10/07', runs: 65, errors: 0 },
];
// --- END MOCK DATA ---

interface WorkflowStatsProps {
  workflowId: string;
}

/**
 * Renders a dashboard of statistics for a single workflow.
 * NOTE: Currently uses MOCK DATA.
 */
export const WorkflowStats: React.FC<WorkflowStatsProps> = ({ workflowId }) => {
  // In a real app, a hook would fetch this data based on workflowId
  // const { stats, history, isLoading } = useWorkflowStats(workflowId);

  return (
    <div className="space-y-6">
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

      {/* 2. Run History Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Run History (Last 7 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <LineChart data={mockRunHistory} dataKey="runs" />
        </CardContent>
      </Card>
      
      {/* 3. Error Log (Placeholder) */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Errors</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500">Error log table coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
};

