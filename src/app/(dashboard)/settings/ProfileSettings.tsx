'use client'; // This is a client component with state and hooks

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Save } from 'lucide-react';
import { useNotifications } from '@/hooks/useNotifications';

/**
 * Profile Settings Component.
 * Contains forms for updating user profile information and changing password.
 */
export const ProfileSettings: React.FC = () => {
  const { user, isLoading: isAuthLoading } = useAuth(); // (We'd add an `updateUser` function to useAuth)
  const { addToast } = useNotifications();
  
  // State for Profile Info form
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [isSubmittingProfile, setIsSubmittingProfile] = useState(false);

  // State for Password Change form
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [isSubmittingPassword, setIsSubmittingPassword] = useState(false);
  
  // --- Handlers ---

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };
  
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  /**
   * Handles submission of the profile information update.
   */
  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingProfile(true);
    
    // --- Placeholder for API Call ---
    // In a real app: await updateUser(user.id, profileData);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
    
    console.log('Profile updated:', profileData);
    addToast({ title: 'Profile Updated', description: 'Your information has been saved.', variant: 'success' });
    setIsSubmittingProfile(false);
  };

  /**
   * Handles submission of the password change request.
   */
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      addToast({ title: 'Password Mismatch', description: 'New passwords do not match.', variant: 'error' });
      return;
    }
    
    setIsSubmittingPassword(true);
    
    // --- Placeholder for API Call ---
    // In a real app: await changePassword(user.id, passwordData.currentPassword, passwordData.newPassword);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay
    
    console.log('Password change requested.');
    addToast({ title: 'Password Updated', description: 'Your password has been changed successfully.', variant: 'success' });
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setIsSubmittingPassword(false);
  };


  return (
    <div className="space-y-8">
      {/* 1. Profile Information Card */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Update your name and email address.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">Full Name</label>
              <Input
                id="name"
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
                disabled={isAuthLoading || isSubmittingProfile}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email Address</label>
              <Input
                id="email"
                name="email"
                type="email"
                value={profileData.email}
                onChange={handleProfileChange}
                disabled={isAuthLoading || isSubmittingProfile}
              />
            </div>
            <Button type="submit" disabled={isSubmittingProfile || isAuthLoading}>
              {isSubmittingProfile ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Save Profile
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {/* 2. Change Password Card */}
      <Card>
        <CardHeader>
          <CardTitle>Change Password</CardTitle>
          <CardDescription>Update your account security.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="currentPassword">Current Password</label>
              <Input
                id="currentPassword"
                name="currentPassword"
                type="password"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                disabled={isSubmittingPassword}
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="newPassword">New Password</label>
              <Input
                id="newPassword"
                name="newPassword"
                type="password"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                disabled={isSubmittingPassword}
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                disabled={isSubmittingPassword}
                required
              />
            </div>
            <Button type="submit" variant="secondary" disabled={isSubmittingPassword}>
              {isSubmittingPassword ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Change Password
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

