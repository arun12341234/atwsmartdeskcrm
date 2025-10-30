import { useState, useEffect, useRef, useCallback } from 'react';
import { useAuthStore } from '@/lib/store/authStore';
import { useRealtime } from './useRealtime'; // To pass messages back to the real-time handler

// Define WebSocket URL (should come from config/env in a real app)
const WS_URL = 'ws://localhost:8000/ws/realtime'; 

/**
 * Custom hook to manage the WebSocket connection lifecycle.
 * Handles connection, disconnection, and sending/receiving messages.
 */
export const useWebSocket = () => {
  const { token, isAuthenticated } = useAuthStore();
  const socketRef = useRef<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  
  // Use a simulated interval for reconnection logic
  const reconnectIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // We are referencing useRealtime here to pass messages to its handler
  const { handleMessage } = useRealtime(); 

  /**
   * Cleans up the current connection and attempts to connect.
   */
  const connect = useCallback(() => {
    if (!isAuthenticated || !token || socketRef.current) return;
    
    // Clean up any existing connection attempt or interval
    if (reconnectIntervalRef.current) {
      clearInterval(reconnectIntervalRef.current);
      reconnectIntervalRef.current = null;
    }

    try {
      // In a real app, the token would be sent here (e.g., via query params or an initial message)
      const ws = new WebSocket(`${WS_URL}?token=${token}`);
      socketRef.current = ws;

      ws.onopen = () => {
        console.log('WS: Connected successfully.');
        setIsConnected(true);
      };

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          handleMessage(message);
        } catch (e) {
          console.error('WS: Error parsing message:', e);
        }
      };

      ws.onclose = () => {
        console.log('WS: Disconnected. Attempting reconnection in 5s...');
        setIsConnected(false);
        // Start reconnection attempt interval only if authenticated
        if (isAuthenticated) {
          reconnectIntervalRef.current = setInterval(connect, 5000);
        }
      };

      ws.onerror = (error) => {
        console.error('WS: Connection error:', error);
        ws.close(); // Force close to trigger the onclose/reconnect logic
      };

    } catch (error) {
      console.error('WS: Fatal connection error:', error);
    }
  }, [isAuthenticated, token, handleMessage]);

  /**
   * Disconnects the socket gracefully.
   */
  const disconnect = useCallback(() => {
    if (reconnectIntervalRef.current) {
      clearInterval(reconnectIntervalRef.current);
      reconnectIntervalRef.current = null;
    }
    if (socketRef.current) {
      socketRef.current.close();
      socketRef.current = null;
      setIsConnected(false);
      console.log('WS: Manually disconnected.');
    }
  }, []);

  /**
   * Sends a JSON message over the WebSocket.
   */
  const sendJsonMessage = useCallback((message: any) => {
    if (socketRef.current && isConnected) {
      socketRef.current.send(JSON.stringify(message));
    } else {
      console.warn('WS: Tried to send message but socket is not open.');
    }
  }, [isConnected]);

  // Main Effect: Connect on mount or when auth state/token changes
  useEffect(() => {
    if (isAuthenticated && token && !socketRef.current) {
      connect();
    }
    
    // Cleanup on unmount or before running new effect
    return () => {
      disconnect();
    };
  }, [isAuthenticated, token, connect, disconnect]);


  return {
    isConnected,
    sendJsonMessage,
    connect,
    disconnect,
  };
};
