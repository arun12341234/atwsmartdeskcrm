'use client'; // Required for client-side hooks (useEffect, useCustomers)

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useCustomers } from '@/hooks/useCustomers';
import { CustomerList } from '@/components/customers/CustomerList';
import { CustomerFilters } from '@/components/customers/CustomerFilters';
import { Button } from '@/components/ui/button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { Plus, Users } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';

/**
 * Main Customer List Page.
 * Fetches and displays the list of customers using the useCustomers hook.
 */
export default function CustomersPage() {
  const { 
    customers, 
    isLoading, 
    error, 
    fetchCustomers 
  } = useCustomers();

  // Fetch customers when the component mounts
  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  /**
   * Renders the main content based on the loading and error states.
   */
  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner text="Loading customers..." />;
    }

    if (error) {
      return (
        <EmptyState
          icon={<Users className="w-16 h-16 text-red-400" />}
          title="Failed to Load Customers"
          description={error}
          action={<Button onClick={() => fetchCustomers()}>Try Again</Button>}
        />
      );
    }

    if (customers.length === 0) {
      return (
        <EmptyState
          icon={<Users className="w-16 h-16 text-gray-400" />}
          title="No Customers Found"
          description="Get started by adding your first customer record."
          action={
            <Link href={ROUTE_PATHS.CUSTOMERS_NEW}>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add First Customer
              </Button>
            </Link>
          }
        />
      );
    }

    // Pass the fetched data to the presentation component
    return <CustomerList customers={customers} />;
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
          <p className="text-gray-500">
            View, manage, and segment all customer records.
          </p>
        </div>
        <Link href={ROUTE_PATHS.CUSTOMERS_NEW}>
          <Button className="w-full md:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            New Customer
          </Button>
        </Link>
      </div>

      {/* Filters Bar */}
      <CustomerFilters onFilterChange={(filters) => {
        console.log('Filters applied:', filters);
        // Add filtering logic to fetchCustomers hook later
      }} />

      {/* Main Content Area */}
      <div className="mt-6">
        {renderContent()}
      </div>
    </div>
  );
}

