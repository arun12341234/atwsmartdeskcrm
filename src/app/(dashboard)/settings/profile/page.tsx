'use client'; // This page renders a client component

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ProfileSettings } from '@/components/settings/ProfileSettings';
import { ArrowLeft, User } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';

/**
 * Profile Settings Page.
 * This route renders the ProfileSettings component, which handles the
 * logic for updating user information and password.
 */
export default function SettingsProfilePage() {

  return (
    <div className="space-y-6 p-4 md:p-6 max-w-3xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center">
            <User className="mr-3 h-8 w-8" />
            Profile Settings
          </h1>
          <p className="text-gray-500">
            Manage your personal information and account security.
          </p>
        </div>
        <Link href={ROUTE_PATHS.SETTINGS_ROOT}>
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Settings
          </Button>
        </Link>
      </div>

      {/* Main Content Area: Profile Settings Component */}
      <div className="mt-6">
        {/* The ProfileSettings component contains the actual forms and logic */}
        <ProfileSettings />
      </div>
    </div>
  );
}

