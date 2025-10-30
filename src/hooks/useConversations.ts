import { useState, useCallback } from 'react';
import { useAuthStore } from '@/lib/store/authStore';
import * as ConversationApi from '@/lib/api/conversations';
import { Conversation, ConversationDetail, Message, NewMessageData } from '@/types/conversation';

/**
 * Custom hook to handle all conversation and messaging-related API operations.
 * Manages state for the conversation list and the currently active thread.
 */
export const useConversations = () => {
  const { isAuthenticated } = useAuthStore();
  
  // State for list view
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  
  // State for active thread view
  const [activeConversation, setActiveConversation] = useState<ConversationDetail | null>(null);
  const [isLoadingThread, setIsLoadingThread] = useState(false);
  const [threadError, setThreadError] = useState<string | null>(null);

  /**
   * Fetches the paginated list of all conversations (the unified inbox).
   */
  const fetchConversations = useCallback(async (page: number = 1) => {
    if (!isAuthenticated) {
      setListError("User not authenticated.");
      return;
    }
    setIsLoadingList(true);
    setListError(null);
    try {
      const response = await ConversationApi.getConversations(page);
      setConversations(response.data); 
    } catch (err) {
      console.error("Error fetching conversations:", err);
      setListError("Failed to load conversations list.");
    } finally {
      setIsLoadingList(false);
    }
  }, [isAuthenticated]);

  /**
   * Fetches the detailed message thread for a specific conversation ID.
   */
  const fetchConversationDetail = useCallback(async (id: string) => {
    if (!isAuthenticated) {
      setThreadError("User not authenticated.");
      return;
    }
    setIsLoadingThread(true);
    setThreadError(null);
    setActiveConversation(null); // Clear previous thread
    try {
      const response = await ConversationApi.getConversationById(id);
      setActiveConversation(response.data as ConversationDetail); 
    } catch (err) {
      console.error(`Error fetching conversation ${id}:`, err);
      setThreadError(`Failed to load conversation details for ID: ${id}.`);
    } finally {
      setIsLoadingThread(false);
    }
  }, [isAuthenticated]);

  /**
   * Sends a new message in the active conversation thread.
   */
  const sendMessage = useCallback(async (conversationId: string, data: NewMessageData) => {
    if (!isAuthenticated) {
      setThreadError("User not authenticated.");
      throw new Error("User not authenticated.");
    }
    
    // 1. Optimistic Update: Create a temporary message and add to thread
    const tempMessage: Message = {
      id: `temp-${Date.now()}`,
      sender: 'agent', // Assuming the agent is sending
      content: data.content,
      timestamp: new Date().toISOString(),
      isRead: true,
      attachments: data.attachments || [],
    };

    setActiveConversation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        messages: [...prev.messages, tempMessage],
        lastMessage: tempMessage.content,
        updatedAt: tempMessage.timestamp,
      };
    });

    try {
      // 2. API Call: Send the message
      const response = await ConversationApi.sendMessage(conversationId, data);
      const finalMessage: Message = response.data;

      // 3. Final Update: Replace optimistic message with real message
      setActiveConversation(prev => {
        if (!prev) return null;
        return {
          ...prev,
          messages: prev.messages.map(msg => 
            msg.id === tempMessage.id ? finalMessage : msg
          ),
          lastMessage: finalMessage.content,
          updatedAt: finalMessage.timestamp,
        };
      });
      return finalMessage;
    } catch (err) {
      console.error(`Error sending message in ${conversationId}:`, err);
      setThreadError("Failed to send message.");
      
      // Revert optimistic update on failure
      setActiveConversation(prev => {
        if (!prev) return null;
        return {
          ...prev,
          messages: prev.messages.filter(msg => msg.id !== tempMessage.id),
        };
      });
      throw err;
    }
  }, [isAuthenticated]);
  
  // Action to mark a conversation as read/unread
  const updateConversationStatus = useCallback(async (id: string, isRead: boolean) => {
    if (!isAuthenticated) return;
    try {
        await ConversationApi.updateConversation(id, { isRead });
        // Optimistically update list state
        setConversations(prev => prev.map(conv => conv.id === id ? { ...conv, isRead } : conv));
    } catch (err) {
        console.error(`Error updating conversation ${id} status:`, err);
    }
  }, [isAuthenticated]);

  return {
    conversations,
    isLoadingList,
    listError,
    fetchConversations,
    
    activeConversation,
    isLoadingThread,
    threadError,
    fetchConversationDetail,
    setActiveConversation, // Allows component to clear thread
    
    sendMessage,
    updateConversationStatus,
    clearErrors: () => { setListError(null); setThreadError(null); },
  };
};
