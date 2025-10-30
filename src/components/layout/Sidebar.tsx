import React from 'react';
import Link from 'next/link';
import { 
  Home, Users, MessageSquare, BarChart3, Workflow, 
  Settings, LogOut, ChevronDown 
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

// Define the main navigation items
const navigation = [
  { name: 'Dashboard', icon: Home, href: '/dashboard' },
  { name: 'Customers', icon: Users, href: '/customers' },
  { name: 'Conversations', icon: MessageSquare, href: '/conversations' },
  { name: 'Analytics', icon: BarChart3, href: '/analytics' },
  { name: 'Workflows', icon: Workflow, href: '/workflows' },
];

// Sidebar component
export const Sidebar = () => {
  // Placeholder for current path logic (e.g., const pathname = usePathname();)
  const currentPath = '/customers'; 

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 shadow-xl shadow-gray-50/10 transition-all duration-300 z-10">
      <div className="flex items-center justify-center h-16 border-b border-gray-200">
        {/* Replace with a logo component or image */}
        <h1 className="text-2xl font-extrabold text-primary-600">SmartDesk</h1>
      </div>

      {/* Main Navigation Links */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = currentPath.startsWith(item.href) && item.href !== '/dashboard' ? true : currentPath === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center p-3 rounded-xl transition-colors duration-200 group',
                isActive
                  ? 'bg-primary-50 text-primary-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-100'
              )}
            >
              <item.icon className="w-5 h-5 mr-3" aria-hidden="true" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer / User Profile / Settings */}
      <div className="p-4 border-t border-gray-200">
        {/* Settings Link */}
        <Link
          href="/settings"
          className={cn(
            'flex items-center p-3 rounded-xl transition-colors duration-200 group',
            currentPath.startsWith('/settings')
              ? 'bg-primary-50 text-primary-700 font-semibold'
              : 'text-gray-600 hover:bg-gray-100'
          )}
        >
          <Settings className="w-5 h-5 mr-3" aria-hidden="true" />
          <span>Settings</span>
        </Link>
        
        {/* User Profile Footer */}
        <div className="flex items-center justify-between p-3 mt-4 hover:bg-gray-100 rounded-xl cursor-pointer transition-colors duration-200">
          <div className="flex items-center">
            {/* Placeholder for Avatar */}
            <div className="w-9 h-9 bg-primary-200 rounded-full flex items-center justify-center text-sm font-medium text-primary-800">
              JD
            </div>
            <div className="ml-3 text-sm">
              <p className="font-semibold text-gray-900 truncate w-32">John Doe</p>
              <p className="text-gray-500">Admin</p>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </aside>
  );
};
