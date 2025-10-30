/**
 * Defines the TypeScript interfaces for the Workflow domain.
 */

// The high-level status of an automation
export type WorkflowStatus = 'active' | 'draft' | 'paused' | 'error';

// The type of event that starts the workflow
export type WorkflowTriggerType =
  | 'Customer Created'
  | 'Lead Score Updated'
  | 'Churn Risk Detected'
  | 'Manual Run';

/**
 * Defines the main structure for a Workflow, as seen in the list view.
 */
export interface WorkflowDefinition {
  id: string;
  name: string;
  description: string;
  triggerType: WorkflowTriggerType | string;
  status: WorkflowStatus;
  runCount: number;
  successRate: number; // 0.0 to 1.0
  lastRun: string | null; // ISO date string
}

// --- Workflow Builder Specific Types ---

// Defines the type of node in the builder
export type NodeType = 'trigger' | 'action' | 'condition' | 'end';

/**
 * Defines the data structure for a single node in the visual builder.
 */
export interface WorkflowNode {
  id: string;
  type: NodeType;
  label: string;
  position: { x: number; y: number };
  data: any; // Data specific to the node (e.g., email content, condition rules)
}

/**
 * Defines the data structure for an edge (connection) between nodes.
 */
export interface WorkflowEdge {
  id: string;
  source: string; // Source node ID
  target: string; // Target node ID
  label?: string; // e.g., "Yes" or "No" for condition branches
}

/**
 * Defines the full structure of a workflow for the builder, including nodes and edges.
 */
export interface WorkflowBuilderData extends WorkflowDefinition {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

