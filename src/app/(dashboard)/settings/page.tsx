'use client'; // Required for client-side hooks (useRouter)

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  User, 
  Users, 
  CreditCard, 
  Cog, 
  Bell, 
  ShieldCheck, 
  ChevronRight 
} from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';

/**
 * Main Settings Hub Page.
 * This page serves as a dashboard/navigation center for all settings sub-pages.
 */
export default function SettingsPage() {

  const settingsLinks = [
    {
      href: ROUTE_PATHS.SETTINGS_PROFILE,
      icon: User,
      title: 'Profile',
      description: 'Manage your personal information and password.',
    },
    {
      href: ROUTE_PATHS.SETTINGS_TEAM,
      icon: Users,
      title: 'Team & Permissions',
      description: 'Add, remove, and manage team members and their roles.',
    },
    {
      href: ROUTE_PATHS.SETTINGS_BILLING,
      icon: CreditCard,
      title: 'Billing',
      description: 'View your subscription, invoices, and payment methods.',
    },
    {
      href: ROUTE_PATHS.SETTINGS_INTEGRATIONS,
      icon: Cog,
      title: 'Integrations',
      description: 'Connect and manage external services and APIs.',
    },
    {
      href: ROUTE_PATHS.SETTINGS_PROFILE, // Placeholder, should be a new route if NotificationPreferences is a full page
      icon: Bell,
      title: 'Notifications',
      description: 'Set your preferences for email and in-app alerts.',
    },
    {
      href: ROUTE_PATHS.SETTINGS_TEAM, // Placeholder, should be a new route
      icon: ShieldCheck,
      title: 'Security',
      description: 'Manage 2FA, API keys, and view security logs.',
    },
  ];

  return (
    <div className="space-y-6 p-4 md:p-6 max-w-5xl mx-auto">
      {/* Header Bar */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-gray-500">
          Manage your account, team, and application settings.
        </p>
      </div>

      {/* Settings Navigation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settingsLinks.map((link) => (
          <Link href={link.href} key={link.title}>
            <Card className="hover:shadow-lg hover:border-blue-500 transition-all cursor-pointer group">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-50 rounded-full">
                    <link.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle>{link.title}</CardTitle>
                    <CardDescription>{link.description}</CardDescription>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

