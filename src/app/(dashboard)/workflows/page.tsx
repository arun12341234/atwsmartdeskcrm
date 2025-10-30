'use client'; // Required for client-side hooks

import React from 'react';
import Link from 'next/link';
import { WorkflowList } from '@/components/workflows/WorkflowList';
import { Button } from '@/components/ui/button';
import { Plus, Workflow } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';
import { WorkflowDefinition } from '@/types/workflow'; // Import the type

// --- MOCK DATA (to be replaced by useWorkflows hook) ---
const mockWorkflowData: WorkflowDefinition[] = [
  {
    id: 'wf_001',
    name: 'New Customer Welcome Email',
    description: 'Sends a welcome email 1 hour after a customer is created.',
    triggerType: 'Customer Created',
    status: 'active',
    runCount: 1420,
    successRate: 0.98,
    lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
  },
  {
    id: 'wf_002',
    name: 'High-Value Lead Alert',
    description: 'Notifies the sales team via Slack when a lead score > 90.',
    triggerType: 'Lead Score Updated',
    status: 'active',
    runCount: 310,
    successRate: 1.0,
    lastRun: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 mins ago
  },
  {
    id: 'wf_003',
    name: 'Churn Risk Follow-up',
    description: 'Creates a task for an agent when a customer churn risk is "High".',
    triggerType: 'Churn Risk Detected',
    status: 'draft',
    runCount: 0,
    successRate: 0,
    lastRun: null,
  },
];
// --- END MOCK DATA ---


/**
 * Main Workflows List Page.
 * Displays all automations and provides a link to the builder.
 * NOTE: Currently uses MOCK DATA.
 */
export default function WorkflowsPage() {

  const handleToggle = (id: string) => {
    console.log('Toggling workflow:', id);
    // Logic to call useWorkflows.updateStatus(id)
  };
  
  const handleDelete = (id: string) => {
    console.log('Deleting workflow:', id);
    // Logic to call useWorkflows.deleteWorkflow(id)
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center">
            <Workflow className="mr-3 h-8 w-8" />
            Workflow Automation
          </h1>
          <p className="text-gray-500">
            Create, manage, and monitor your automated processes.
          </p>
        </div>
        <Link href={ROUTE_PATHS.WORKFLOWS_BUILDER}>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Workflow
          </Button>
        </Link>
      </div>

      {/* Main Content Area: Workflow List */}
      <div className="mt-6">
        <WorkflowList
          workflows={mockWorkflowData}
          onToggleStatus={handleToggle}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

