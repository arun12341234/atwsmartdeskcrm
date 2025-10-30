'use client'; // Required for client-side hooks

import React, { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useConversations } from '@/hooks/useConversations';
import { ConversationList } from '@/components/conversations/ConversationList';
import { MessageThread } from '@/components/conversations/MessageThread';
import { MessageComposer } from '@/components/conversations/MessageComposer';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/button';
import { Inbox, MessageSquare, Send } from 'lucide-react';
import { ROUTE_PATHS } from '@/config/routes';
import { NewMessageData } from '@/types/conversation';

/**
 * Conversation Detail Page.
 * Displays the full inbox layout with an active conversation thread selected.
 */
export default function ConversationDetailPage() {
  const router = useRouter();
  const params = useParams();
  const activeId = params.id as string; // Get active conversation ID from URL

  const { 
    conversations, 
    isLoadingList, 
    listError, 
    fetchConversations,
    
    activeConversation,
    isLoadingThread,
    threadError,
    fetchConversationDetail,
    sendMessage
  } = useConversations();

  // Fetch conversation list on mount
  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  // Fetch the specific conversation thread when the ID changes
  useEffect(() => {
    if (activeId) {
      fetchConversationDetail(activeId);
    }
  }, [fetchConversationDetail, activeId]);

  /**
   * Handles selection of a *different* conversation from the list.
   */
  const handleConversationSelect = (id: string) => {
    // Navigate to the dynamic route for the new conversation
    router.push(ROUTE_PATHS.CONVERSATIONS_DETAIL(id));
  };
  
  /**
   * Handles sending a new message via the composer.
   */
  const handleSendMessage = async (content: string, attachments?: File[]) => {
    if (!activeId) return;
    
    const messageData: NewMessageData = {
      content,
      // In a real app, attachments would be uploaded and URLs provided
      attachments: attachments ? attachments.map(f => ({ name: f.name, url: 'temp_url', type: f.type })) : [],
    };
    
    try {
      await sendMessage(activeId, messageData);
    } catch (err) {
      // Error is handled in the hook, but we log it here
      console.error("Failed to send message:", err);
    }
  };

  /**
   * Renders the conversation list panel (Left Side).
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
        activeConversationId={activeId} // Pass the active ID for highlighting
        onSelect={handleConversationSelect}
      />
    );
  };
  
  /**
   * Renders the message thread panel (Right Side).
   */
  const renderThread = () => {
    if (isLoadingThread) {
      return (
        <div className="flex flex-col h-full items-center justify-center">
          <LoadingSpinner text="Loading conversation..." />
        </div>
      );
    }
    
    if (threadError) {
      return (
        <EmptyState
          icon={<MessageSquare className="w-16 h-16 text-red-400" />}
          title="Error Loading Thread"
          description={threadError}
          action={<Button onClick={() => fetchConversationDetail(activeId)}>Try Again</Button>}
        />
      );
    }
    
    if (!activeConversation) {
      return (
        <EmptyState
          icon={<MessageSquare className="w-16 h-16 text-gray-400" />}
          title="Conversation Not Found"
          description="The selected conversation could not be loaded."
        />
      );
    }
    
    return (
      <div className="flex flex-col h-full">
        {/* We would put a header here with customer info */}
        {/* <ThreadHeader customer={activeConversation.customer} /> */}
        
        <MessageThread 
          messages={activeConversation.messages} 
          currentUserId="agent" // Assuming the logged-in user is 'agent'
        />
        <MessageComposer 
          onSendMessage={handleSendMessage} 
          // We'd also pass isSending state here
        />
      </div>
    );
  };

  return (
    <div className="flex h-[calc(100vh-theme(spacing.16))]"> {/* Full height minus header */}
      {/* Left Panel: Conversation List */}
      <aside className="w-full md:w-1/3 lg:w-1/4 border-r border-gray-200 overflow-y-auto">
        {renderConversationList()}
      </aside>

      {/* Right Panel: Message Thread Area */}
      <main className="flex-1 flex flex-col h-full">
        {renderThread()}
      </main>
    </div>
  );
}

