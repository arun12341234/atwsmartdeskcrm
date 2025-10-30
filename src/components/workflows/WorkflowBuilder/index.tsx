'use client'; // This is a complex client-side component

import React, { useState, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { WorkflowNode } from '@/types/workflow'; // Import types

// Import the sub-components
import { Canvas } from './Canvas';
import { NodePalette } from './NodePalette';
import { NodeEditor } from './NodeEditor';

// Import ReactFlow utilities
import {
  NodeChange,
  EdgeChange,
  applyNodeChanges,
  applyEdgeChanges,
  Connection,
  addEdge,
} from 'reactflow';

// --- MOCK DATA for Builder ---
import {
  WorkflowNode as Node,
  WorkflowEdge as Edge,
} from '@/types/workflow';

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'trigger',
    label: 'Trigger: Customer Created',
    position: { x: 100, y: 150 },
    data: { triggerType: 'customer_created' },
  },
  {
    id: '2',
    type: 'action',
    label: 'Action: Send Email',
    position: { x: 400, y: 150 },
    data: { templateId: 'welcome_email', delay: '1 hour' },
  },
  {
    id: '3',
    type: 'end',
    label: 'End',
    position: { x: 700, y: 150 },
    data: {},
  },
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', label: 'On Success' },
  { id: 'e2-3', source: '2', target: '3' },
];
// --- END MOCK DATA ---

/**
 * Main Workflow Builder component.
 * Orchestrates the Canvas, Palette, and Editor panels.
 * This component manages the state of nodes, edges, and the selected node.
 */
export const WorkflowBuilder: React.FC = () => {
  // State for the nodes and edges (Managed by the parent)
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  /**
   * FIX: ReactFlow state change handlers.
   * These are passed directly to the ReactFlow component via the Canvas.
   */
  const onNodesChange = useCallback(
    (changes: NodeChange[]) =>
      setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) =>
      setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );
  
  const onConnect = useCallback(
    (params: Connection) =>
      setEdges((eds) => addEdge({ ...params, type: 'default' }, eds)),
    []
  );

  /**
   * Callback for when a node is clicked on the canvas.
   */
  const onNodeClick = useCallback(
    (node: Node) => {
      setSelectedNode(node);
    },
    []
  );

  /**
   * Callback for when the properties of the selected node are updated
   * in the NodeEditor.
   */
  const onNodeUpdate = (updatedNode: Node) => {
    setNodes((prevNodes) =>
      prevNodes.map((node) =>
        node.id === updatedNode.id ? updatedNode : node
      )
    );
    setSelectedNode(updatedNode);
  };

  /**
 * Callback to add a new node (dragged from NodePalette).
 */
  const onNodeAdd = (nodeType: string, position: { x: number; y: number }) => {
    // Determine the type and label based on the dropped type
    let type: Node['type'] = 'action';
    let label = 'New Action';
    if (nodeType.includes('trigger')) {
      type = 'trigger';
      label = 'New Trigger';
    } else if (nodeType.includes('condition')) {
      type = 'condition';
      label = 'New Condition';
    }

    const newNode: Node = {
      id: `node_${nodes.length + 1}`,
      type: type,
      label: label,
      position,
      data: {},
    };
    setNodes((prev) => [...prev, newNode]);
  };

  return (
    <div className="flex w-full h-full bg-gray-100">
      {/* 1. Left Panel: Node Palette */}
      <aside className="w-64 h-full bg-white border-r border-gray-200 p-4">
        <NodePalette onNodeDragStart={(type) => console.log('Dragging:', type)} />
      </aside>

      {/* 2. Center Panel: Canvas */}
      <main className="flex-1 h-full">
        <Canvas
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={() => setSelectedNode(null)}
          onNodeAdd={onNodeAdd}
        />
      </main>

      {/* 3. Right Panel: Node Editor */}
      <aside className="w-80 h-full bg-white border-l border-gray-200">
        <NodeEditor
          selectedNode={selectedNode}
          onUpdate={onNodeUpdate}
          onClose={() => setSelectedNode(null)}
        />
      </aside>
    </div>
  );
};
