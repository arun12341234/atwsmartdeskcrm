'use client'; // Required for client-side hooks (useRouter, useState)

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCustomers } from '@/hooks/useCustomers';
import { CustomerForm } from '@/components/customers/CustomerForm';
import { Button } from '@/components/ui/button';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';
import Link from 'next/link';
import { CustomerFormData } from '@/types/customer'; // Import the form data type

/**
 * Customer Create Page.
 * Handles the logic for creating a new customer record.
 */
export default function NewCustomerPage() {
  const router = useRouter();
  const { createCustomer } = useCustomers();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Handles the form submission by calling the createCustomer function.
   */
  const handleSubmit = async (data: CustomerFormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      // Call the createCustomer function from the hook
      const newCustomer = await createCustomer(data);
      
      // On success, navigate to the newly created customer's detail page
      router.push(ROUTE_PATHS.CUSTOMERS_DETAIL(newCustomer.id));
      
    } catch (err) {
      console.error('Failed to create customer:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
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
        <h1 className="text-2xl font-bold tracking-tight flex items-center">
          <UserPlus className="mr-3 h-6 w-6" />
          Create New Customer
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
        <CustomerForm
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
          // No initialData is passed, so the form knows it's in 'create' mode
        />
      </div>
    </div>
  );
}

