import { useEffect, useCallback } from 'react';
import { useAuthStore } from '@/lib/store/authStore';
// Note: useWebSocket.ts handles the actual connection, we just call it here.
import { useWebSocket } from './useWebSocket'; 
import { useNotifications } from './useNotifications';

/**
 * Custom hook to handle real-time updates via WebSocket connection.
 * Subscribes to different event types (e.g., new message, customer update)
 * and dispatches actions to the relevant stores/hooks.
 */
export const useRealtime = () => {
  const { isAuthenticated } = useAuthStore();
  const { isConnected, sendJsonMessage } = useWebSocket();
  const { addToast } = useNotifications();

  /**
   * Processes incoming JSON messages from the WebSocket.
   */
  const handleMessage = useCallback((message: any) => {
    // Assuming the message payload looks like: { type: 'NEW_MESSAGE', data: { ... } }
    if (!message || !message.type) return;

    switch (message.type) {
      case 'NEW_MESSAGE':
        // Handle new message arrival (e.g., update conversation store)
        console.log('Realtime: New Message received:', message.data);
        addToast({
          title: 'New Message',
          description: `From ${message.data.sender}: ${message.data.content.substring(0, 30)}...`,
          variant: 'default',
        });
        // Logic to update the active conversation or conversation list would go here.
        break;

      case 'CUSTOMER_UPDATED':
        // Handle customer data update (e.g., update customer store)
        console.log('Realtime: Customer updated:', message.data.name);
        addToast({
          title: 'Customer Updated',
          description: `${message.data.name} was updated by another agent.`,
          variant: 'secondary',
        });
        // Logic to update customer cache would go here.
        break;

      case 'AGENT_TYPING':
        // Handle typing indicator update
        // Logic to show/hide typing indicator in the active conversation thread would go here.
        console.log('Realtime: Agent is typing:', message.data.agentId);
        break;

      case 'WORKFLOW_TRIGGERED':
        // Handle workflow execution notification
        console.log('Realtime: Workflow triggered:', message.data.workflowName);
        addToast({
          title: 'Automation Alert',
          description: `Workflow '${message.data.workflowName}' executed successfully.`,
          variant: 'success',
        });
        break;

      default:
        console.log('Realtime: Unknown message type:', message.type);
        break;
    }
  }, [addToast]);
  
  // Set up message listener on connection change
  useEffect(() => {
    if (isConnected) {
        // Here, we would register the handleMessage callback with the actual WebSocket client instance.
        // For now, this serves as a placeholder for subscription logic.
        console.log('Realtime: WebSocket connected. Ready to subscribe to events.');
    }
    
    // Cleanup function (unsubscribe) would go here
  }, [isConnected]);
  
  // Attempt to connect when authenticated (The useWebSocket hook handles the actual reconnection logic)
  useEffect(() => {
      if (isAuthenticated) {
          console.log('Realtime: User authenticated. Attempting WS connection...');
          // The useWebSocket hook is responsible for managing the connection based on state.
      }
  }, [isAuthenticated]);

  /**
   * Public method to send a specific event through the WebSocket.
   */
  const sendRealtimeEvent = useCallback((type: string, payload: any) => {
    if (isConnected) {
      sendJsonMessage({ type, ...payload });
    } else {
      console.warn('Cannot send real-time event: WebSocket not connected.');
    }
  }, [isConnected, sendJsonMessage]);


  return {
    isConnected,
    handleMessage, // Exposed for external logic (e.g., useWebSocket setup)
    sendRealtimeEvent,
  };
};
