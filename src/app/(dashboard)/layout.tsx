import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';

// Main layout for all authenticated dashboard pages
export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen bg-gray-50">
      
      {/* 1. Sidebar (Fixed width, left side) */}
      <Sidebar />

      <div className="flex flex-col flex-1 overflow-hidden">
        
        {/* 2. Header (Top bar) */}
        <Header />

        {/* 3. Main Content Area (Scrollable) */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 lg:p-8">
          {children}
        </main>
        
        {/* Note: Footer component could be added here if needed */}
        {/* <Footer /> */}
      </div>
    </div>
  );
}
