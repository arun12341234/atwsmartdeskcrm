'use client'; // This is a client component

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, CreditCard, Download, Plus } from 'lucide-react';
import { useNotifications } from '@/hooks/useNotifications';
import { usePermissions } from '@/hooks/usePermissions';

// --- MOCK DATA (to be replaced by billing/Stripe hook) ---
const mockPlan = {
  name: 'Pro Plan',
  price: '$99/mo',
  userLimit: 10,
  customerLimit: 50000,
  status: 'active',
  nextBillingDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toLocaleDateString(), // 15 days from now
};

const mockPaymentMethods = [
  { id: 'pm_001', type: 'Visa', last4: '4242', expiration: '12/26', isDefault: true },
  { id: 'pm_002', type: 'Mastercard', last4: '5555', expiration: '08/25', isDefault: false },
];

const mockInvoices = [
  { id: 'inv_001', date: '2025-10-01', amount: '$99.00', status: 'Paid' },
  { id: 'inv_002', date: '2025-09-01', amount: '$99.00', status: 'Paid' },
  { id: 'inv_003', date: '2025-08-01', amount: '$99.00', status: 'Paid' },
];
// --- END MOCK DATA ---


/**
 * Billing Settings Component.
 * Handles display of subscription plans, payment methods, and invoices.
 */
export const BillingSettings: React.FC = () => {
  const { addToast } = useNotifications();
  const { checkPermission } = usePermissions();
  
  // Check if user has permission to manage billing
  const canManageBilling = checkPermission('settings:billing');

  const handleManageSubscription = () => {
    if (!canManageBilling) {
      addToast({ title: 'Permission Denied', description: 'Contact your admin to manage billing.', variant: 'error' });
      return;
    }
    // Logic to redirect to a Stripe billing portal
    console.log('Redirecting to billing portal...');
    addToast({ title: 'Redirecting...', description: 'Opening the customer billing portal.', variant: 'default' });
  };
  
  const handleAddPaymentMethod = () => {
    if (!canManageBilling) return;
    console.log('Adding new payment method...');
  };
  
  const handleDownloadInvoice = (invoiceId: string) => {
    console.log('Downloading invoice:', invoiceId);
    addToast({ title: 'Downloading Invoice...', description: `Invoice ${invoiceId} is being prepared.`, variant: 'default' });
  };


  return (
    <div className="space-y-8">
      {/* 1. Current Plan Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Current Subscription</CardTitle>
            <CardDescription>Your active plan and usage details.</CardDescription>
          </div>
          <Button 
            variant="outline" 
            onClick={handleManageSubscription}
            disabled={!canManageBilling}
          >
            Manage Subscription
          </Button>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-2xl font-bold text-blue-600">{mockPlan.name} ({mockPlan.price})</h3>
            <p className="text-sm text-gray-500">
              Next payment of {mockPlan.price} is due on {mockPlan.nextBillingDate}.
            </p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
              <span className="text-sm">{mockPlan.userLimit} Team Members</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
              <span className="text-sm">{mockPlan.customerLimit.toLocaleString()} Customers</span>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* 2. Payment Methods Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Payment Methods</CardTitle>
            <CardDescription>Your saved credit and debit cards.</CardDescription>
          </div>
          <Button 
            variant="secondary" 
            size="sm"
            onClick={handleAddPaymentMethod}
            disabled={!canManageBilling}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add New Method
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockPaymentMethods.map((method) => (
              <div key={method.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-gray-500" />
                  <div>
                    <span className="font-medium">{method.type}</span> ending in {method.last4}
                    <p className="text-sm text-gray-500">Expires {method.expiration}</p>
                  </div>
                </div>
                {method.isDefault && <Badge variant="outline">Default</Badge>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* 3. Invoice History Card */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice History</CardTitle>
          <CardDescription>View and download your past invoices.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.id}</TableCell>
                  <TableCell>{invoice.date}</TableCell>
                  <TableCell>{invoice.amount}</TableCell>
                  <TableCell>
                    <Badge variant={invoice.status === 'Paid' ? 'success' : 'warning'}>
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDownloadInvoice(invoice.id)}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

