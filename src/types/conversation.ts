/**
 * Defines the TypeScript interfaces for the Conversation domain (Unified Inbox).
 */
import { Customer } from './customer'; // A conversation is linked to a customer

export type ConversationStatus = 'open' | 'closed' | 'pending' | 'spam';
export type ChannelType = 'email' | 'chat' | 'phone' | 'social';
export type MessageSender = 'agent' | 'customer' | 'system';

/**
 * Defines the structure for a single file attachment in a message.
 */
export interface Attachment {
  id?: string;
  name: string;
  url: string;
  type: string; // e.g., 'image/png', 'application/pdf'
  size?: number; // in bytes
}

/**
 * Defines the structure for a single message within a thread.
 */
export interface Message {
  id: string;
  sender: MessageSender;
  agentId?: string; // ID of the agent who sent, if sender is 'agent'
  content: string;
  timestamp: string; // ISO date string
  isRead: boolean;
  attachments?: Attachment[];
}

/**
 * Defines the structure for a conversation as seen in the inbox list.
 * This is a lightweight summary.
 */
export interface Conversation {
  id: string;
  customerName: string;
  customerId: string;
  avatarUrl?: string;
  channel: ChannelType;
  status: ConversationStatus;
  unreadCount: number;
  lastMessage: string; // Truncated content of the last message
  updatedAt: string; // ISO date string of the last message
  isRead: boolean;
}

/**
 * Defines the full data structure for an active conversation,
 * including the complete message history.
 */
export interface ConversationDetail extends Conversation {
  customer: Customer; // Full customer object
  messages: Message[];
  assignedAgentId?: string;
  tags?: string[];
}

/**
 * Defines the data required to send a new message.
 */
export interface NewMessageData {
  content: string;
  attachments?: Omit<Attachment, 'id'>[];
}

