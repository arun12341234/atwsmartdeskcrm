import React from 'react';
import { Search, Bell, Menu, User, Settings, LogOut, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input'; // Placeholder UI component
import { Button } from '@/components/ui/button'; // Placeholder UI component
import { DropdownMenu } from '@/components/ui/dropdown-menu'; // Placeholder UI component

// Header component
export const Header = () => {
  // Placeholder: Current page title logic
  const pageTitle = 'Customers Overview';

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between h-16 px-4 lg:px-6 bg-white border-b border-gray-200 shadow-sm">
      
      {/* 1. Left Section: Page Title (Mobile hidden) */}
      <div className="hidden md:block">
        <h2 className="text-xl font-semibold text-gray-900">{pageTitle}</h2>
      </div>

      {/* 2. Middle Section: Global Search */}
      <div className="flex-1 max-w-lg mx-auto px-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input 
            type="search" 
            placeholder="Search Customers, Conversations, and more..." 
            className="w-full pl-10 pr-4 h-10 rounded-xl bg-gray-100 border-gray-200 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          />
        </div>
      </div>
      
      {/* 3. Right Section: Actions and User Menu */}
      <div className="flex items-center space-x-3">
        {/* Notifications */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative w-10 h-10 rounded-full hover:bg-gray-100"
        >
          <Bell className="w-5 h-5 text-gray-600" />
          {/* Unread count badge */}
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 border border-white"></span>
        </Button>

        {/* Mobile Menu Toggle (Visible only on mobile) */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="md:hidden w-10 h-10 rounded-full hover:bg-gray-100"
        >
          <Menu className="w-5 h-5 text-gray-600" />
        </Button>
        
        {/* User Menu (Placeholder for DropdownMenu component) */}
        <DropdownMenu>
          <div className="flex items-center p-1 rounded-full cursor-pointer hover:bg-gray-100 transition-colors">
            {/* Avatar Placeholder */}
            <div className="w-8 h-8 bg-primary-200 rounded-full flex items-center justify-center text-xs font-medium text-primary-800">
              JD
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400 ml-1" />
          </div>
          {/* Dropdown Menu Items (e.g., Profile, Settings, Logout) would go here */}
        </DropdownMenu>
      </div>
    </header>
  );
};
