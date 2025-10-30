'use client'; // Required for client-side hooks

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useConversations } from '@/hooks/useConversations';
import { ConversationList } from '@/components/conversations/ConversationList';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/button';
import { Inbox, MessageSquare } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';

/**
 * Main Conversations (Unified Inbox) Page.
 * Displays the list of conversations and the active message thread.
 * This is the root page, so no thread is selected by default.
 */
export default function ConversationsPage() {
  const router = useRouter();
  const { 
    conversations, 
    isLoadingList, 
    listError, 
    fetchConversations 
  } = useConversations();

  // Fetch conversations when the component mounts
  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  /**
   * Handles selection of a conversation from the list.
   */
  const handleConversationSelect = (id: string) => {
    // Navigate to the dynamic route for that conversation
    router.push(ROUTE_PATHS.CONVERSATIONS_DETAIL(id));
  };

  /**
   * Renders the conversation list panel.
   */
  const renderConversationList = () => {
    if (isLoadingList) {
      return (
        <div className="flex items-center justify-center h-full">
          <LoadingSpinner text="Loading inbox..." />
        </div>
      );
    }

    if (listError) {
      return (
        <EmptyState
          icon={<Inbox className="w-12 h-12 text-red-400" />}
          title="Failed to Load Inbox"
          description={listError}
          action={<Button onClick={() => fetchConversations()}>Try Again</Button>}
        />
      );
    }

    return (
      <ConversationList
        conversations={conversations}
        activeConversationId={null} // No conversation is active on this root page
        onSelect={handleConversationSelect}
      />
    );
  };

  return (
    <div className="flex h-[calc(100vh-theme(spacing.16))]"> {/* Full height minus header */}
      {/* Left Panel: ConversationList */}
      <aside className="w-full md:w-1/3 lg:w-1/4 border-r border-gray-200 overflow-y-auto">
        {renderConversationList()}
      </aside>

      {/* Right Panel: Message Thread Area (Empty State) */}
      <main className="flex-1 hidden md:flex items-center justify-center bg-gray-50">
        <EmptyState
          icon={<MessageSquare className="w-16 h-16 text-gray-400" />}
          title="Select a Conversation"
          description="Choose a conversation from the list on the left to view messages."
        />
      </main>
    </div>
  );
}

