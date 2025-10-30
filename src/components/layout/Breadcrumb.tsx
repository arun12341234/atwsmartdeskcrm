import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

// Define a type for a single breadcrumb item
interface BreadcrumbItem {
  href: string;
  label: string;
  isCurrent: boolean;
}

// Breadcrumb component
interface BreadcrumbProps {
  // Example data structure: 
  // [{ href: '/dashboard', label: 'Dashboard' }, { href: '/customers', label: 'Customers' }]
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol role="list" className="flex items-center space-x-2">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center text-sm">
            {index === 0 && (
              // Use Home icon for the first link (usually Dashboard)
              <Link href={item.href} className="text-gray-400 hover:text-gray-600 transition-colors">
                <Home className="w-4 h-4" />
                <span className="sr-only">{item.label}</span>
              </Link>
            )}

            {index > 0 && (
              <>
                {/* Separator icon */}
                <ChevronRight className="w-4 h-4 mx-2 text-gray-300" />
                
                <Link
                  href={item.href}
                  aria-current={item.isCurrent ? 'page' : undefined}
                  className={cn(
                    'transition-colors',
                    item.isCurrent
                      ? 'text-primary-600 font-medium'
                      : 'text-gray-500 hover:text-gray-700'
                  )}
                >
                  {item.label}
                </Link>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
