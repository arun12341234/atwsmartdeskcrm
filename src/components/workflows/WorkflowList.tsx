'use client';

import React from 'react';
import { WorkflowDefinition } from '@/types/workflow';
import { WorkflowCard } from './WorkflowCard';
import { EmptyState } from '@/components/common/EmptyState';
import { Workflow } from 'lucide-react';

interface WorkflowListProps {
  workflows: WorkflowDefinition[];
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * Renders a list of WorkflowCard components.
 */
export const WorkflowList: React.FC<WorkflowListProps> = ({
  workflows,
  onToggleStatus,
  onDelete,
}) => {
  if (workflows.length === 0) {
    return (
      <EmptyState
        icon={<Workflow className="w-16 h-16 text-gray-400" />}
        title="No Workflows Created"
        description="Get started by creating your first automation."
        // Action button is on the parent page
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {workflows.map((workflow) => (
        <WorkflowCard
          key={workflow.id}
          workflow={workflow}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

