'use client'; // Required for client-side hooks

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useCustomers } from '@/hooks/useCustomers';
import { CustomerForm } from '@/components/customers/CustomerForm';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';
import Link from 'next/link';
import { CustomerFormData, CustomerDetail } from '@/types/customer';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { UserX } from 'lucide-react';

/**
 * Customer Edit Page.
 * Handles fetching existing data and updating a customer record.
 */
export default function EditCustomerPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string; // Get customer ID from URL

  const { 
    customerDetail, 
    fetchCustomerDetail, 
    updateCustomer,
    isLoading: isFetchingData, // Renamed for clarity
  } = useCustomers();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 1. Fetch the customer's data on component mount
  useEffect(() => {
    if (id) {
      fetchCustomerDetail(id);
    }
  }, [fetchCustomerDetail, id]);

  /**
   * Handles the form submission by calling the updateCustomer function.
   */
  const handleSubmit = async (data: CustomerFormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      // Call the updateCustomer function from the hook
      await updateCustomer(id, data);
      
      // On success, navigate back to the customer's detail page
      router.push(ROUTE_PATHS.CUSTOMERS_DETAIL(id));
      
    } catch (err) {
      console.error('Failed to update customer:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Renders the main content (loader, error, or form).
   */
  const renderContent = () => {
    if (isFetchingData) {
      return <LoadingSpinner text="Loading customer data for editing..." />;
    }

    if (!customerDetail) {
      return (
        <EmptyState
          icon={<UserX className="w-16 h-16 text-red-400" />}
          title="Customer Data Not Found"
          description="We couldn't load the customer data required for editing."
        />
      );
    }
    
    // We have the data, render the form
    return (
      <CustomerForm
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        // Pass the fetched data to pre-populate the form
        initialData={customerDetail}
      />
    );
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header Bar */}
      <div className="flex justify-between items-center">
        <Link href={ROUTE_PATHS.CUSTOMERS_DETAIL(id)}>
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Cancel Edit
          </Button>
        </Link>
        <h1 className="text-2xl font-bold tracking-tight flex items-center">
          <Edit className="mr-3 h-6 w-6" />
          Edit Customer
        </h1>
      </div>

      {/* Error Display */}
      {error && (
        <div className="p-4 text-sm text-center bg-red-50 text-red-700 border border-red-200 rounded-lg">
          {error}
        </div>
      )}

      {/* Main Content Area */}
      <div className="mt-6">
        {renderContent()}
      </div>
    </div>
  );
}

