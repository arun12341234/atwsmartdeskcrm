'use client'; // This page renders a client component

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BillingSettings } from '@/components/settings/BillingSettings';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';

/**
 * Billing Settings Page.
 * This route renders the BillingSettings component, which handles the
 * logic for managing subscriptions, payment methods, and invoices.
 */
export default function SettingsBillingPage() {

  return (
    <div className="space-y-6 p-4 md:p-6 max-w-5xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center">
            <CreditCard className="mr-3 h-8 w-8" />
            Billing & Subscription
          </h1>
          <p className="text-gray-500">
            Manage your subscription plan, payment methods, and view invoices.
          </p>
        </div>
        <Link href={ROUTE_PATHS.SETTINGS_ROOT}>
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Settings
          </Button>
        </Link>
      </div>

      {/* Main Content Area: Billing Settings Component */}
      <div className="mt-6">
        {/* The BillingSettings component contains the actual logic */}
        <BillingSettings />
      </div>
    </div>
  );
}

