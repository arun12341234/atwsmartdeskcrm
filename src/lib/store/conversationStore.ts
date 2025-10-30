import { create } from 'zustand';
import { Conversation, ConversationDetail, Message } from '@/types/conversation';
import { immer } from 'zustand/middleware/immer';

/**
 * Zustand store for managing the global state of the unified inbox and active conversation thread.
 * Uses 'immer' middleware for easily managing complex, nested state updates (like message arrays).
 */

interface ConversationStore {
  // Inbox List State
  conversations: Conversation[];
  activeConversationId: string | null;

  // Active Thread State
  activeThread: ConversationDetail | null;

  // Actions
  setConversations: (conversations: Conversation[]) => void;
  setActiveConversation: (id: string | null, detail?: ConversationDetail) => void;
  addMessageToThread: (message: Message) => void;
  updateConversationSummary: (id: string, update: Partial<Conversation>) => void;
}

export const useConversationStore = create<ConversationStore>()(
  immer((set, get) => ({
    conversations: [],
    activeConversationId: null,
    activeThread: null,

    /**
     * Replaces the entire conversation list (e.g., after an API fetch).
     */
    setConversations: (conversations) =>
      set((state) => {
        state.conversations = conversations;
      }),

    /**
     * Sets the active conversation ID and optionally loads the thread details.
     */
    setActiveConversation: (id, detail) =>
      set((state) => {
        state.activeConversationId = id;
        state.activeThread = detail || null;
      }),

    /**
     * Adds a new message to the currently active thread.
     * This is used for both agent messages and real-time incoming messages.
     */
    addMessageToThread: (message) =>
      set((state) => {
        if (state.activeThread) {
          // Add the new message to the end of the thread
          state.activeThread.messages.push(message);

          // Update the list summary for the active conversation
          state.conversations = state.conversations.map((conv) => {
            if (conv.id === state.activeThread?.id) {
              return {
                ...conv,
                lastMessage: message.content,
                updatedAt: message.timestamp,
                isRead: true, // Mark as read since it's active
              };
            }
            return conv;
          });
        }
      }),

    /**
     * Updates key fields on a conversation summary in the main list.
     * Used for real-time status changes (e.g., unread, assigned).
     */
    updateConversationSummary: (id, update) =>
      set((state) => {
        const index = state.conversations.findIndex((c) => c.id === id);
        if (index !== -1) {
          state.conversations[index] = { ...state.conversations[index], ...update };
        }
      }),
  }))
);

We've successfully implemented the **Conversation Store**. The next logical and final store to implement is the **UI Store** (`src/lib/store/uiStore.ts`) to manage non-data-related state (like sidebar visibility, modals, etc.). Shall we proceed with that now?