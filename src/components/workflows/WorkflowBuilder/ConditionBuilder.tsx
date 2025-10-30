'use client'; // This is a highly interactive client component

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';
import { X, Plus } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

// --- Type Definitions for Conditions ---
export interface ConditionRule {
  id: string;
  field: string;
  operator: string;
  value: string;
}

export type ConditionGroupLogic = 'AND' | 'OR';

export interface ConditionGroup {
  id: string;
  logic: ConditionGroupLogic;
  rules: (ConditionRule | ConditionGroup)[];
}

type Rule = ConditionRule | ConditionGroup;

// --- Mock Data for Dropdowns ---
const MOCK_FIELDS = [
  { id: 'healthScore', label: 'Health Score' },
  { id: 'tag', label: 'Customer Tag' },
  { id: 'email', label: 'Customer Email' },
];
const MOCK_OPERATORS = [
  { id: 'eq', label: 'Equals' },
  { id: 'neq', label: 'Not Equals' },
  { id: 'gt', label: 'Greater Than' },
  { id: 'lt', label: 'Less Than' },
  { id: 'contains', label: 'Contains' },
];

interface ConditionRuleBuilderProps {
  rule: ConditionRule;
  onUpdate: (id: string, newRule: ConditionRule) => void;
  onRemove: (id: string) => void;
}

/**
 * Renders a single row for a Condition Rule (e.g., "Health Score > 50")
 */
const ConditionRuleBuilder: React.FC<ConditionRuleBuilderProps> = ({ rule, onUpdate, onRemove }) => {
  
  const updateField = (key: keyof ConditionRule, value: string) => {
    onUpdate(rule.id, { ...rule, [key]: value });
  };

  return (
    <div className="flex items-center space-x-2 p-2 bg-white rounded-lg border">
      {/* Field Dropdown */}
      <Select value={rule.field} onValueChange={(val) => updateField('field', val)}>
        <SelectTrigger className="w-[150px]">
          <SelectValue placeholder="Select field" />
        </SelectTrigger>
        <SelectContent>
          {MOCK_FIELDS.map(f => <SelectItem key={f.id} value={f.id}>{f.label}</SelectItem>)}
        </SelectContent>
      </Select>
      
      {/* Operator Dropdown */}
      <Select value={rule.operator} onValueChange={(val) => updateField('operator', val)}>
        <SelectTrigger className="w-[120px]">
          <SelectValue placeholder="Select operator" />
        </SelectTrigger>
        <SelectContent>
          {MOCK_OPERATORS.map(op => <SelectItem key={op.id} value={op.id}>{op.label}</SelectItem>)}
        </SelectContent>
      </Select>
      
      {/* Value Input */}
      <Input
        placeholder="Value"
        value={rule.value}
        onChange={(e) => updateField('value', e.target.value)}
        className="flex-1"
      />
      
      {/* Remove Button */}
      <Button variant="ghost" size="icon" onClick={() => onRemove(rule.id)}>
        <X className="w-4 h-4 text-red-500" />
      </Button>
    </div>
  );
};


interface ConditionGroupBuilderProps {
  group: ConditionGroup;
  onUpdate: (id: string, newGroup: ConditionGroup) => void;
  onRemove?: (id: string) => void; // Root group cannot be removed
}

/**
 * Renders a recursive group of conditions (AND/OR).
 */
const ConditionGroupBuilder: React.FC<ConditionGroupBuilderProps> = ({ group, onUpdate, onRemove }) => {

  const updateLogic = (logic: ConditionGroupLogic) => {
    onUpdate(group.id, { ...group, logic });
  };

  const addRule = () => {
    const newRule: ConditionRule = {
      id: `rule_${Date.now()}`,
      field: 'healthScore',
      operator: 'gt',
      value: '50',
    };
    onUpdate(group.id, { ...group, rules: [...group.rules, newRule] });
  };
  
  const addGroup = () => {
    const newGroup: ConditionGroup = {
      id: `group_${Date.now()}`,
      logic: 'AND',
      rules: [],
    };
    onUpdate(group.id, { ...group, rules: [...group.rules, newGroup] });
  };
  
  const updateNestedRule = (id: string, newRule: Rule) => {
    const newRules = group.rules.map(r => (r.id === id ? newRule : r));
    onUpdate(group.id, { ...group, rules: newRules });
  };
  
  const removeNestedRule = (id: string) => {
    const newRules = group.rules.filter(r => r.id !== id);
    onUpdate(group.id, { ...group, rules: newRules });
  };

  return (
    <div className="p-4 rounded-lg border-2 border-dashed bg-gray-50/50 space-y-3">
      {/* Group Header: Logic (AND/OR) and Remove Group Button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <Button
            size="sm"
            variant={group.logic === 'AND' ? 'default' : 'secondary'}
            onClick={() => updateLogic('AND')}
          >
            AND
          </Button>
          <Button
            size="sm"
            variant={group.logic === 'OR' ? 'default' : 'secondary'}
            onClick={() => updateLogic('OR')}
          >
            OR
          </Button>
        </div>
        {onRemove && (
          <Button variant="ghost" size="icon" onClick={() => onRemove(group.id)}>
            <X className="w-4 h-4 text-red-500" />
          </Button>
        )}
      </div>

      {/* Rules Area */}
      <div className="space-y-3 pl-4 border-l-2">
        {group.rules.map(rule => {
          // Check if the item is a group or a rule
          if ('logic' in rule) {
            // It's a nested group
            return (
              <ConditionGroupBuilder
                key={rule.id}
                group={rule as ConditionGroup}
                onUpdate={updateNestedRule}
                onRemove={removeNestedRule}
              />
            );
          } else {
            // It's a single rule
            return (
              <ConditionRuleBuilder
                key={rule.id}
                rule={rule as ConditionRule}
                onUpdate={updateNestedRule}
                onRemove={removeNestedRule}
              />
            );
          }
        })}
      </div>
      
      {/* Add Buttons */}
      <div className="flex items-center space-x-2 pt-2">
        <Button variant="outline" size="sm" onClick={addRule}>
          <Plus className="w-4 h-4 mr-2" />
          Add Rule
        </Button>
        <Button variant="outline" size="sm" onClick={addGroup}>
          <Plus className="w-4 h-4 mr-2" />
          Add Group
        </Button>
      </div>
    </div>
  );
};


/**
 * The main Condition Builder component.
 * This is the entry point, usually shown inside the NodeEditor.
 */
export const ConditionBuilder: React.FC = () => {
  // Initialize the root condition group
  const [rootGroup, setRootGroup] = useState<ConditionGroup>({
    id: 'root',
    logic: 'AND',
    rules: [
      { id: 'rule_1', field: 'healthScore', operator: 'gt', value: '70' }
    ],
  });

  return (
    <ConditionGroupBuilder
      group={rootGroup}
      onUpdate={(id, newGroup) => setRootGroup(newGroup)}
      // No onRemove prop for the root group
    />
  );
};

