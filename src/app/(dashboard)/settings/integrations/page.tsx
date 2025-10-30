'use client'; // This page renders client components

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { IntegrationCard } from '@/components/integrations/IntegrationCard';
import { ArrowLeft, Cog } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';
import { Integration } from '@/types/common'; // Assuming an Integration type

// --- MOCK DATA (to be replaced by useIntegrations hook) ---
const mockIntegrations: Integration[] = [
  {
    id: 'integ_001',
    name: 'Slack',
    description: 'Send real-time alerts to Slack channels.',
    logoUrl: 'https://placehold.co/40x40/4A154B/FFFFFF?text=S',
    status: 'connected',
  },
  {
    id: 'integ_002',
    name: 'Salesforce',
    description: 'Sync customer data and leads with Salesforce.',
    logoUrl: 'https://placehold.co/40x40/00A1E0/FFFFFF?text=SF',
    status: 'not_connected',
  },
  {
    id: 'integ_003',
    name: 'Mailchimp',
    description: 'Sync contacts with your Mailchimp email lists.',
    logoUrl: 'https://placehold.co/40x40/FFE01B/271C1C?text=M',
    status: 'connected',
  },
  {
    id: 'integ_004',
    name: 'Google Calendar',
    description: 'Sync CRM tasks and meetings with your calendar.',
    logoUrl: 'https://placehold.co/40x40/4285F4/FFFFFF?text=G',
    status: 'not_connected',
  },
];
// --- END MOCK DATA ---


/**
 * Integrations Settings Page.
 * This route renders a list of available and connected integrations.
 */
export default function SettingsIntegrationsPage() {

  const handleConnect = (id: string) => {
    console.log('Connecting integration:', id);
    // Logic to call useIntegrations.connect(id)
  };

  const handleConfigure = (id: string) => {
    console.log('Configuring integration:', id);
    // Logic to open configuration modal/page
  };

  return (
    <div className="space-y-6 p-4 md:p-6 max-w-5xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center">
            <Cog className="mr-3 h-8 w-8" />
            Integrations & API
          </h1>
          <p className="text-gray-500">
            Connect SmartDesk CRM to your other services.
          </p>
        </div>
        <Link href={ROUTE_PATHS.SETTINGS_ROOT}>
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Settings
          </Button>
        </Link>
      </div>

      {/* Main Content Area: Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockIntegrations.map((integration) => (
          <IntegrationCard
            key={integration.id}
            integration={integration}
            onConnect={() => handleConnect(integration.id)}
            onConfigure={() => handleConfigure(integration.id)}
          />
        ))}
      </div>
    </div>
  );
}

