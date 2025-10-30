'use client'; // Required for client-side hooks

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { WorkflowBuilder } from '@/components/workflows/WorkflowBuilder';
import { ArrowLeft, Save, Play } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';

/**
 * Workflow Builder Page.
 * This page hosts the main visual automation editor component.
 */
export default function WorkflowBuilderPage() {

  const handleSave = () => {
    // Logic to call useWorkflows.saveWorkflow(nodes, edges)
    console.log('Saving workflow...');
  };
  
  const handleTestRun = () => {
    // Logic to call useWorkflows.testWorkflow(nodes, edges)
    console.log('Testing workflow...');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.16))]"> {/* Full height minus header */}
      
      {/* 1. Builder Header Bar */}
      <header className="flex justify-between items-center p-3 border-b border-gray-200 bg-white">
        <div className="flex items-center gap-3">
          <Link href={ROUTE_PATHS.WORKFLOWS_LIST}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link>
          <div>
            <input 
              type="text" 
              defaultValue="Untitled Workflow" 
              className="text-lg font-semibold border-none focus:ring-1 focus:ring-blue-500 rounded-md p-1"
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" onClick={handleTestRun}>
            <Play className="mr-2 h-4 w-4" />
            Test Run
          </Button>
          <Button size="sm" onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Workflow
          </Button>
        </div>
      </header>

      {/* 2. Main Builder Component */}
      {/* This component contains the Canvas, NodePalette, and NodeEditor.
        It will fill the remaining vertical space.
      */}
      <div className="flex-1 overflow-hidden">
        <WorkflowBuilder />
      </div>
    </div>
  );
}
