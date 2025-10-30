import { useState, useCallback } from 'react';
import { useAuthStore } from '@/lib/store/authStore';
import * as CustomerApi from '@/lib/api/customers';
import { Customer, CustomerFormData, CustomerDetail } from '@/types/customer';

/**
 * Custom hook to handle all customer-related API operations.
 * Manages local state for customer lists and individual customer details.
 */
export const useCustomers = () => {
  const { isAuthenticated } = useAuthStore();
  
  // State for list view
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // State for detail view
  const [customerDetail, setCustomerDetail] = useState<CustomerDetail | null>(null);

  /**
   * Fetches a paginated list of customers from the API.
   */
  const fetchCustomers = useCallback(async (page: number = 1, limit: number = 20) => {
    if (!isAuthenticated) {
      setError("User not authenticated.");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const response = await CustomerApi.getCustomers(page, limit);
      // For simplicity, we assume the response structure matches our Customer[] type.
      // In a real app, this would merge with existing state for pagination.
      setCustomers(response.data); 
    } catch (err) {
      console.error("Error fetching customers:", err);
      setError("Failed to load customer list.");
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  /**
   * Fetches details for a single customer.
   */
  const fetchCustomerDetail = useCallback(async (id: string) => {
    if (!isAuthenticated) {
      setError("User not authenticated.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setCustomerDetail(null); // Clear previous detail
    try {
      const response = await CustomerApi.getCustomerById(id);
      setCustomerDetail(response.data as CustomerDetail); // Assuming a detailed type
    } catch (err) {
      console.error(`Error fetching customer ${id}:`, err);
      setError(`Failed to load customer details for ID: ${id}.`);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);


  /**
   * Creates a new customer record.
   */
  const createCustomer = useCallback(async (data: CustomerFormData) => {
    if (!isAuthenticated) {
      setError("User not authenticated.");
      return;
    }
    try {
      // API call to POST new customer data
      const response = await CustomerApi.createCustomer(data);
      
      // Optionally update the list state or navigate away
      console.log('Customer created:', response.data);
      return response.data; // Return the newly created customer object
    } catch (err) {
      console.error("Error creating customer:", err);
      setError("Failed to create new customer.");
      throw err; // Re-throw for component handling
    }
  }, [isAuthenticated]);

  /**
   * Updates an existing customer record.
   */
  const updateCustomer = useCallback(async (id: string, data: CustomerFormData) => {
    if (!isAuthenticated) {
      setError("User not authenticated.");
      return;
    }
    try {
      const response = await CustomerApi.updateCustomer(id, data);
      
      // Update the local detail state if it matches the current customer
      if (customerDetail && customerDetail.id === id) {
          setCustomerDetail(prev => ({ ...prev!, ...response.data }));
      }
      console.log(`Customer ${id} updated:`, response.data);
      return response.data;
    } catch (err) {
      console.error(`Error updating customer ${id}:`, err);
      setError("Failed to update customer.");
      throw err;
    }
  }, [isAuthenticated, customerDetail]);

  /**
   * Deletes a customer record.
   */
  const deleteCustomer = useCallback(async (id: string) => {
    if (!isAuthenticated) {
      setError("User not authenticated.");
      return;
    }
    try {
      await CustomerApi.deleteCustomer(id);
      
      // Optimistically remove the customer from the list state
      setCustomers(prev => prev.filter(c => c.id !== id));
      console.log(`Customer ${id} deleted.`);

    } catch (err) {
      console.error(`Error deleting customer ${id}:`, err);
      setError("Failed to delete customer.");
      throw err;
    }
  }, [isAuthenticated]);

  return {
    // List state and actions
    customers,
    isLoading,
    error,
    fetchCustomers,
    
    // Detail state and actions
    customerDetail,
    fetchCustomerDetail,
    
    // Mutation actions
    createCustomer,
    updateCustomer,
    deleteCustomer,
    clearError: () => setError(null),
  };
};
