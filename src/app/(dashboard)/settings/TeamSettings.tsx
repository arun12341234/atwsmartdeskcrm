'use client'; // This is a client component

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Plus, UserPlus, Trash2, ChevronDown } from 'lucide-react';
import { usePermissions } from '@/hooks/usePermissions'; // For RBAC
import { useNotifications } from '@/hooks/useNotifications';
import { User } from '@/types/user'; // Import the user type

// --- MOCK DATA (to be replaced by useTeam hook) ---
const mockTeamData: (User & { status: 'active' | 'pending' })[] = [
  {
    id: 'user_001',
    name: 'Alice Johnson (You)',
    email: 'alice@smartdesk.com',
    role: 'admin',
    avatarUrl: 'https://placehold.co/40x40/E0E7FF/4338CA?text=AJ',
    lastLogin: new Date().toISOString(),
    firstName: 'Alice',
    lastName: 'Johnson',
    status: 'active',
  },
  {
    id: 'user_002',
    name: 'Bob Smith',
    email: 'bob@smartdesk.com',
    role: 'manager',
    avatarUrl: 'https://placehold.co/40x40/DBEAFE/1E40AF?text=BS',
    lastLogin: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    firstName: 'Bob',
    lastName: 'Smith',
    status: 'active',
  },
  {
    id: 'user_003',
    name: 'Charlie Lee',
    email: 'charlie@smartdesk.com',
    role: 'agent',
    avatarUrl: 'https://placehold.co/40x40/D1FAE5/065F46?text=CL',
    lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    firstName: 'Charlie',
    lastName: 'Lee',
    status: 'active',
  },
  {
    id: 'user_004',
    name: 'diana.grey@example.com',
    email: 'diana.grey@example.com',
    role: 'viewer',
    avatarUrl: '', // Will use fallback
    lastLogin: '',
    firstName: 'Diana',
    lastName: 'Grey',
    status: 'pending', // Invitation pending
  },
];
// --- END MOCK DATA ---


/**
 * Team Settings Component.
 * Handles inviting new members and managing existing members' roles.
 */
export const TeamSettings: React.FC = () => {
  const { addToast } = useNotifications();
  const { checkPermission } = usePermissions();

  // Check if the current user has permission to manage the team
  const canManageTeam = checkPermission('settings:team:manage');

  const [teamMembers, setTeamMembers] = useState(mockTeamData);
  
  // State for new invite
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('agent');
  const [isInviting, setIsInviting] = useState(false);

  /**
   * Handles inviting a new team member.
   */
  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail || !canManageTeam) return;

    setIsInviting(true);
    // --- Placeholder for API Call ---
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Optimistically add to list (simulating backend response)
    const newUser: (User & { status: 'active' | 'pending' }) = {
      id: `user_${Math.floor(Math.random() * 1000)}`,
      name: inviteEmail,
      email: inviteEmail,
      role: inviteRole,
      status: 'pending',
      lastLogin: '',
      firstName: '',
      lastName: '',
    };
    setTeamMembers(prev => [...prev, newUser]);
    
    addToast({ title: 'Invitation Sent', description: `${inviteEmail} has been invited.`, variant: 'success' });
    setInviteEmail('');
    setIsInviting(false);
  };
  
  /**
   * Handles removing a team member.
   */
  const handleRemove = (id: string, name: string) => {
    if (!canManageTeam) {
      addToast({ title: 'Permission Denied', description: 'You cannot remove team members.', variant: 'error' });
      return;
    }
    // Confirmation logic would go here
    
    setTeamMembers(prev => prev.filter(m => m.id !== id));
    addToast({ title: 'Member Removed', description: `${name} has been removed from the team.`, variant: 'success' });
  };
  
  /**
   * Handles changing a member's role.
   */
  const handleRoleChange = (id: string, newRole: string) => {
    setTeamMembers(prev => prev.map(m => m.id === id ? { ...m, role: newRole } : m));
  };
  
  // Get initials for Avatar fallback
  const getInitials = (name: string, email: string) => {
    if (name && name.includes(' ')) {
      return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
    }
    return (name || email).substring(0, 2).toUpperCase();
  };


  return (
    <div className="space-y-8">
      {/* 1. Invite New Member Card */}
      {canManageTeam && (
        <Card>
          <CardHeader>
            <CardTitle>Invite New Member</CardTitle>
            <CardDescription>
              Enter the email address and select a role for the new team member.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleInvite} className="flex flex-col md:flex-row gap-4">
              <Input
                type="email"
                placeholder="new.member@example.com"
                className="flex-1"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                required
              />
              <Select value={inviteRole} onValueChange={setInviteRole}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="agent">Agent</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
              <Button type="submit" disabled={isInviting}>
                {isInviting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserPlus className="mr-2 h-4 w-4" />}
                Send Invite
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
      
      {/* 2. Team Members List Card */}
      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
          <CardDescription>Manage your existing team members and their roles.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teamMembers.map((member) => (
                <TableRow key={member.id}>
                  {/* Member Cell */}
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={member.avatarUrl} />
                        <AvatarFallback>{getInitials(member.name, member.email)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-sm text-gray-500">{member.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  
                  {/* Status Cell */}
                  <TableCell>
                    <Badge variant={member.status === 'active' ? 'success' : 'secondary'}>
                      {member.status === 'active' ? 'Active' : 'Pending'}
                    </Badge>
                  </TableCell>

                  {/* Last Login Cell */}
                  <TableCell>
                    {member.lastLogin ? new Date(member.lastLogin).toLocaleDateString() : 'N/A'}
                  </TableCell>

                  {/* Role Cell */}
                  <TableCell>
                    <Select 
                      value={member.role} 
                      onValueChange={(newRole) => handleRoleChange(member.id, newRole)}
                      disabled={!canManageTeam || member.role === 'admin'} // Cannot edit self/other admins
                    >
                      <SelectTrigger className="w-[120px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="agent">Agent</SelectItem>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="viewer">Viewer</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>

                  {/* Actions Cell */}
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      disabled={!canManageTeam || member.role === 'admin'} // Cannot remove self/other admins
                      onClick={() => handleRemove(member.id, member.name)}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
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

