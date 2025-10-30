import React, { ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils/cn';

interface EmptyStateProps {
  /**
   * The icon to display above the title.
   */
  icon: ReactNode;
  /**
   * The main headline for the empty state.
   */
  title: string;
  /**
   * A brief description of why the state is empty or what to do next.
   */
  description: string;
  /**
   * An optional action button or link (e.g., "Add First Customer").
   */
  action?: ReactNode;
  /**
   * If true, renders the component inside a Card.
   * @default true
   */
  useCard?: boolean;
}

/**
 * A reusable component for displaying a consistent empty state message.
 * Used when a list is empty, data isn't found, or for initial setup.
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  useCard = true,
}) => {
  const content = (
    <div className="flex flex-col items-center justify-center text-center p-8 md:p-12">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-500 mb-6">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );

  if (useCard) {
    return (
      <Card className="border-dashed border-gray-300">
        <CardContent className="p-0">
          {content}
        </CardContent>
      </Card>
    );
  }

  return content;
};

