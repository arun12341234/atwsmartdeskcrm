'use client'; // This is a client component

import React from 'react';
// FIX: Import the correct type 'ConnectionLineComponentProps'
import { ConnectionLineComponentProps, getSimpleBezierPath } from 'reactflow';

/**
 * Custom Connection Line component for the Workflow Builder.
 * Renders an animated, dashed line when the user is dragging a new connection.
 */
// FIX: Use the correct type 'ConnectionLineComponentProps'
export const ConnectionLine: React.FC<ConnectionLineComponentProps> = ({
  fromX,
  fromY,
  toX,
  toY,
  fromPosition,
  toPosition,
}) => {
  // Get the path for the line
  const [edgePath] = getSimpleBezierPath({
    sourceX: fromX,
    sourceY: fromY,
    sourcePosition: fromPosition,
    targetX: toX,
    targetY: toY,
    targetPosition: toPosition,
  });

  return (
    <g>
      <path
        fill="none"
        stroke="#2563EB" // Blue-600
        strokeWidth={2}
        className="animated"
        d={edgePath}
        style={{
          strokeDasharray: '5 5', // Dashed line
          animation: 'dashdraw 0.5s linear infinite',
        }}
      />
      {/* We add a CSS keyframe animation for 'dashdraw' in globals.css or this component's style
        @keyframes dashdraw { to { stroke-dashoffset: -10; } }
      */}
    </g>
  );
};

