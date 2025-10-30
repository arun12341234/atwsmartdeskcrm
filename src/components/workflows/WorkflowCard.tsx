'use client';

import React from 'react';
import { WorkflowDefinition } from '@/types/workflow';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch'; // We will need to create this simple component
import { Play, Zap, Clock, CheckCircle, BarChart, MoreVertical, Edit, Trash2 } from 'lucide-react';
import { formatDateTime, formatNumber } from '@/lib/utils/formatters';

interface WorkflowCardProps {
  workflow: WorkflowDefinition;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * Renders a single Workflow Card with its details and actions.
 */
export const WorkflowCard: React.FC<WorkflowCardProps> = ({
  workflow,
  onToggleStatus,
  onDelete,
}) => {
  const isActive = workflow.status === 'active';

  const getStatusVariant = (): 'success' | 'secondary' => {
    return isActive ? 'success' : 'secondary';
  };

  return (
    <Card className="flex flex-col justify-between h-full">
      <CardHeader>
        <div className="flex justify-between items-start">
          {/* Title and Trigger */}
          <div>
            <CardTitle className="text-lg font-semibold">{workflow.name}</CardTitle>
            <CardDescription className="flex items-center text-sm mt-1">
              <Play className="w-4 h-4 mr-2 text-gray-500" />
              Trigger: {workflow.triggerType}
            </CardDescription>
          </div>
          
          {/* Status Toggle */}
          <div className="flex items-center space-x-2">
            <Switch
              id={`status-toggle-${workflow.id}`}
              checked={isActive}
              onCheckedChange={() => onToggleStatus(workflow.id)}
            />
            <label htmlFor={`status-toggle-${workflow.id}`} className="text-sm font-medium">
              {isActive ? 'Active' : 'Draft'}
            </label>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600 h-10">
          {workflow.description}
        </p>
        
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center">
            <Zap className="w-4 h-4 mr-2 text-gray-400" />
            <span>{formatNumber(workflow.runCount)} runs</span>
          </div>
          <div className="flex items-center">
            <CheckCircle className="w-4 h-4 mr-2 text-gray-400" />
            <span>{workflow.successRate * 100}% success</span>
          </div>
          <div className="flex items-center col-span-2">
            <Clock className="w-4 h-4 mr-2 text-gray-400" />
            <span>Last run: {workflow.lastRun ? formatDateTime(workflow.lastRun) : 'N/A'}</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between">
        <Button variant="outline" size="sm">
          <BarChart className="w-4 h-4 mr-2" />
          View Stats
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <Edit className="w-4 h-4 mr-2" />
              Edit Workflow
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-red-600"
              onClick={() => onDelete(workflow.id)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
};

// --- Minimal Switch Component ---
// This is needed by WorkflowCard but is not in the original UI list.
const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      'peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2',
      'data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-gray-200',
      className
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        'pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform',
        'data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0'
      )}
    />
  </SwitchPrimitives.Root>
));
Switch.displayName = 'Switch';

// We need to import the Radix primitive for the Switch to work
import * as SwitchPrimitives from '@radix-ui/react-switch';
import { cn } from '@/lib/utils/cn';

