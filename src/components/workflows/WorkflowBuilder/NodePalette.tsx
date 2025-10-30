'use client'; // This component has client-side drag events

import React, { DragEvent } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Cog, AlertTriangle, Mail, Users, Zap } from 'lucide-react';

// Define the available nodes
const paletteNodes = {
  triggers: [
    { type: 'customer_created', label: 'Customer Created', icon: Users },
    { type: 'lead_score_updated', label: 'Lead Score Updated', icon: Zap },
  ],
  actions: [
    { type: 'send_email', label: 'Send Email', icon: Mail },
    { type: 'update_customer_tag', label: 'Update Customer Tag', icon: Users },
  ],
  logic: [
    { type: 'condition_if', label: 'Condition: IF/ELSE', icon: AlertTriangle },
  ],
};

interface NodePaletteProps {
  onNodeDragStart: (type: string) => void;
}

/**
 * Draggable item component for the palette.
 */
const DraggableNode: React.FC<{ type: string; label: string; icon: React.ElementType }> = ({
  type,
  label,
  icon: Icon,
}) => {
  const onDragStart = (event: DragEvent) => {
    // Set the data to be transferred
    event.dataTransfer.setData('application/reactflow-nodetype', type);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="p-3 border border-gray-200 rounded-lg bg-white shadow-sm cursor-grab active:cursor-grabbing flex items-center space-x-3 transition-all hover:shadow-md hover:border-blue-500"
      onDragStart={onDragStart}
      draggable
    >
      <Icon className="w-5 h-5 text-gray-500" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
};

/**
 * The Node Palette component.
 * Displays a list of draggable nodes that can be added to the canvas.
 */
export const NodePalette: React.FC<NodePaletteProps> = ({ onNodeDragStart }) => {
  return (
    <div className="space-y-6">
      {/* Triggers Section */}
      <div>
        <h4 className="text-sm font-semibold text-gray-500 mb-2 flex items-center">
          <Play className="w-4 h-4 mr-2" />
          TRIGGERS
        </h4>
        <div className="space-y-2">
          {paletteNodes.triggers.map((node) => (
            <DraggableNode
              key={node.type}
              type={node.type}
              label={node.label}
              icon={node.icon}
            />
          ))}
        </div>
      </div>

      {/* Actions Section */}
      <div>
        <h4 className="text-sm font-semibold text-gray-500 mb-2 flex items-center">
          <Cog className="w-4 h-4 mr-2" />
          ACTIONS
        </h4>
        <div className="space-y-2">
          {paletteNodes.actions.map((node) => (
            <DraggableNode
              key={node.type}
              type={node.type}
              label={node.label}
              icon={node.icon}
            />
          ))}
        </div>
      </div>
      
      {/* Logic Section */}
      <div>
        <h4 className="text-sm font-semibold text-gray-500 mb-2 flex items-center">
          <AlertTriangle className="w-4 h-4 mr-2" />
          LOGIC
        </h4>
        <div className="space-y-2">
          {paletteNodes.logic.map((node) => (
            <DraggableNode
              key={node.type}
              type={node.type}
              label={node.label}
              icon={node.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

