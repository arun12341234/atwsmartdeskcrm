'use client'; // This component has client-side state

import React, { useState, useEffect, ChangeEvent } from 'react';
import { WorkflowNode } from '@/types/workflow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';
import { X, Save } from 'lucide-react';

interface NodeEditorProps {
  selectedNode: WorkflowNode | null;
  onUpdate: (node: WorkflowNode) => void;
  onClose: () => void;
}

/**
 * Renders the correct configuration form for a 'Trigger' node.
 */
const TriggerNodeEditor: React.FC<{ node: WorkflowNode; onUpdate: (data: any) => void }> = ({ node, onUpdate }) => {
  const [triggerType, setTriggerType] = useState(node.data.triggerType || 'customer_created');

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Trigger Event</label>
        <Select value={triggerType} onValueChange={(value) => {
          setTriggerType(value);
          onUpdate({ ...node.data, triggerType: value });
        }}>
          <SelectTrigger>
            <SelectValue placeholder="Select trigger" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="customer_created">Customer Created</SelectItem>
            <SelectItem value="lead_score_updated">Lead Score Updated</SelectItem>
            <SelectItem value="churn_risk_detected">Churn Risk Detected</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

/**
 * Renders the correct configuration form for a 'Send Email' action node.
 */
const SendEmailActionEditor: React.FC<{ node: WorkflowNode; onUpdate: (data: any) => void }> = ({ node, onUpdate }) => {
  const [formData, setFormData] = useState({
    templateId: node.data.templateId || '',
    delay: node.data.delay || '0 hours',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const newData = { ...formData, [name]: value };
    setFormData(newData);
    onUpdate({ ...node.data, ...newData });
  };
  
  const handleSelectChange = (value: string) => {
    const newData = { ...formData, delay: value };
    setFormData(newData);
    onUpdate({ ...node.data, ...newData });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="templateId" className="text-sm font-medium">Email Template ID</label>
        <Input
          id="templateId"
          name="templateId"
          placeholder="welcome_email_v1"
          value={formData.templateId}
          onChange={handleChange}
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Delay</label>
        <Select value={formData.delay} onValueChange={handleSelectChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select delay" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0 hours">Send Immediately</SelectItem>
            <SelectItem value="1 hour">1 Hour</SelectItem>
            <SelectItem value="1 day">1 Day</SelectItem>
            <SelectItem value="3 days">3 Days</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};


/**
 * The Node Editor sidebar component.
 * Displays a form to edit the properties of the currently selected node.
 */
export const NodeEditor: React.FC<NodeEditorProps> = ({
  selectedNode,
  onUpdate,
  onClose,
}) => {
  
  /**
   * Renders the specific configuration form based on the node's type.
   */
  const renderEditorForm = () => {
    if (!selectedNode) return null;

    // A utility function to handle the data update from sub-forms
    const handleDataUpdate = (data: any) => {
      onUpdate({ ...selectedNode, data });
    };

    // Use the node 'type' (from the palette) or 'label' to determine which form to show
    const nodeTypeKey = selectedNode.label.toLowerCase(); // e.g., "action: send email"

    if (nodeTypeKey.includes('trigger')) {
      return <TriggerNodeEditor node={selectedNode} onUpdate={handleDataUpdate} />;
    }
    
    if (nodeTypeKey.includes('send email')) {
      return <SendEmailActionEditor node={selectedNode} onUpdate={handleDataUpdate} />;
    }
    
    // Default fallback
    return <p className="text-sm text-gray-500">This node has no configuration.</p>;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold">
          {selectedNode ? selectedNode.label : 'Editor'}
        </h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {selectedNode ? (
          renderEditorForm()
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-sm text-gray-500">Select a node to edit its properties.</p>
          </div>
        )}
      </div>
      
      {/* Footer */}
      {selectedNode && (
        <div className="p-4 border-t border-gray-200">
          <Button className="w-full" onClick={onClose}>
            <Save className="w-4 h-4 mr-2" />
            Apply Changes
          </Button>
        </div>
      )}
    </div>
  );
};

