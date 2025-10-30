'use client'; // Required for client-side hooks (useParams, useEffect)

import React, { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useCustomers } from '@/hooks/useCustomers';
import { CustomerProfile } from '@/components/customers/CustomerProfile';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/button';
import { ArrowLeft, UserX } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';
import Link from 'next/link';

/**
 * Customer Detail Page.
 * Fetches and displays the full profile for a single customer.
 */
export default function CustomerDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string; // Get customer ID from URL

  const {
    customerDetail,
    isLoading,
    error,
    fetchCustomerDetail
  } = useCustomers();

  // Fetch the specific customer's details when the component mounts or ID changes
  useEffect(() => {
    if (id) {
      fetchCustomerDetail(id);
    }
  }, [fetchCustomerDetail, id]);

  /**
   * Handles the 'Edit' button click from the CustomerProfile component.
   */
  const handleEdit = () => {
    router.push(ROUTE_PATHS.CUSTOMERS_EDIT(id));
  };

  /**
   * Renders the main content based on loading, error, and data states.
   */
  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner text="Loading customer profile..." />;
    }

    if (error) {
      return (
        <EmptyState
          icon={<UserX className="w-16 h-16 text-red-400" />}
          title="Customer Not Found"
          description={error}
          action={
            <Button onClick={() => fetchCustomerDetail(id)}>
              Try Again
            </Button>
          }
        />
      );
    }

    if (!customerDetail) {
      return (
        <EmptyState
          icon={<UserX className="w-16 h-16 text-gray-400" />}
          title="No Customer Data"
          description="The requested customer profile could not be loaded."
        />
      );
    }

    return (
      <CustomerProfile
        customer={customerDetail}
        onEdit={handleEdit}
      />
    );
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header Bar */}
      <div className="flex justify-between items-center">
        <Link href={ROUTE_PATHS.CUSTOMERS_LIST}>
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Customers
          </Button>
        </Link>
        {/* Title could be dynamically set to customerDetail.name if loaded */}
        <h1 className="text-2xl font-bold tracking-tight">
          Customer Profile
        </h1>
      </div>

      {/* Main Content Area */}
      <div className="mt-6">
        {renderContent()}
      </div>
    </div>
  );
}

