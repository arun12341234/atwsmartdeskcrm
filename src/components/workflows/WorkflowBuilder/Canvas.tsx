'use client'; // This is a highly interactive client component

import React, { useCallback, DragEvent, useMemo } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  Controls,
  Background,
  NodeChange,
  EdgeChange,
  Connection,
  addEdge,
  EdgeTypes,
  NodeTypes,
} from 'reactflow';
// We must import the CSS for reactflow to work
import 'reactflow/dist/style.css'; 

import {
  WorkflowNode as Node,
  WorkflowEdge as Edge,
  NodeType,
} from '@/types/workflow';
import { ConnectionLine } from './ConnectionLine';
import { Card } from '@/components/ui/card';
import { Play, Cog, AlertTriangle, Flag } from 'lucide-react';

// --- Custom Node Components (Minimal Placeholders) ---
// These are defined here for completeness of the builder.

const CustomNodeWrapper: React.FC<{ label: string; type: NodeType; children: React.ReactNode }> = ({ label, type, children }) => {
  const nodeColors = {
    trigger: 'border-green-500 bg-green-50',
    action: 'border-blue-500 bg-blue-50',
    condition: 'border-yellow-500 bg-yellow-50',
    end: 'border-gray-500 bg-gray-50',
  };
  const iconMap = {
    trigger: <Play className="w-4 h-4 text-green-700" />,
    action: <Cog className="w-4 h-4 text-blue-700" />,
    condition: <AlertTriangle className="w-4 h-4 text-yellow-700" />,
    end: <Flag className="w-4 h-4 text-gray-700" />,
  };
  
  return (
    <Card className={`w-64 shadow-md ${nodeColors[type] || 'border-gray-300'}`}>
      <div className="flex items-center space-x-2 p-3 border-b">
        {iconMap[type]}
        <span className="text-sm font-semibold">{label}</span>
      </div>
      <div className="p-3 text-xs">
        {children}
      </div>
    </Card>
  );
};

const TriggerNode = ({ data }: { data: { triggerType: string } }) => (
  <CustomNodeWrapper label="Trigger" type="trigger">
    When: {data.triggerType}
  </CustomNodeWrapper>
);
const ActionNode = ({ data }: { data: { templateId?: string; delay?: string } }) => (
  <CustomNodeWrapper label="Action" type="action">
    {data.templateId ? `Send Email: ${data.templateId}` : 'Do Action'}
    {data.delay && ` (Delay: ${data.delay})`}
  </CustomNodeWrapper>
);
const ConditionNode = ({ data }: { data: {} }) => (
  <CustomNodeWrapper label="Condition" type="condition">
    If... (Click to edit)
  </CustomNodeWrapper>
);
const EndNode = ({ data }: { data: {} }) => (
  <CustomNodeWrapper label="End" type="end">
    Workflow finishes.
  </CustomNodeWrapper>
);
// --- End Custom Node Components ---


interface CanvasProps {
  nodes: Node[];
  edges: Edge[];
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  onNodeClick: (node: Node) => void;
  onPaneClick: () => void;
  onNodeAdd: (type: string, position: { x: number; y: number }) => void;
}

/**
 * The main Canvas component for the Workflow Builder.
 * This is now a "controlled" component that receives its state via props.
 */
const CanvasComponent: React.FC<CanvasProps> = ({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  onNodeClick,
  onPaneClick,
  onNodeAdd,
}) => {
  // Define custom node types for ReactFlow
  const nodeTypes: NodeTypes = useMemo(() => ({
    trigger: TriggerNode,
    action: ActionNode,
    condition: ConditionNode,
    end: EndNode,
  }), []);
  
  // Define custom edge types
  const edgeTypes: EdgeTypes = useMemo(() => ({
    default: ConnectionLine,
  }), []);

  // --- Drag and Drop from Palette ---
  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow-nodetype');
      if (!type) return;

      // We need to project the screen position to the ReactFlow pane position
      // This requires the reactFlowInstance, but for simplicity, we'll estimate
      const position = { x: event.clientX - 300, y: event.clientY - 100 }; // Adjust for palette/header offset

      onNodeAdd(type, position);
    },
    [onNodeAdd]
  );
  // --- End Drag and Drop ---

  return (
    <div className="w-full h-full" onDragOver={onDragOver} onDrop={onDrop}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => onNodeClick(node)}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
      >
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
};

/**
 * Wrapper component to provide the ReactFlowProvider context.
 */
export const Canvas: React.FC<CanvasProps> = (props) => (
  <ReactFlowProvider>
    <CanvasComponent {...props} />
  </ReactFlowProvider>
);
