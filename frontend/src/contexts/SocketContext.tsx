import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Socket } from 'socket.io-client';

interface SocketContextType {
  socket: Socket | null;
  activeUsers: number;
}

const SocketContext = createContext<SocketContextType>({
  socket: null,
  activeUsers: 0,
});

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [activeUsers, setActiveUsers] = useState(0);

  useEffect(() => {
    // Connect once the page has painted and the browser is idle: the socket (live chat,
    // "N viewing now") isn't needed for the first screen and its handshake competed with it
    let socketInstance: Socket | null = null;
    let cancelled = false;
    // The client library itself (~13KB gzip) is fetched only now, not with the main bundle
    const connect = async () => {
      const { io } = await import('socket.io-client');
      if (cancelled) return;
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const socketUrl = apiUrl.replace(/\/api$/, '');

      const instance = io(socketUrl, {
        withCredentials: true,
        transports: ['polling', 'websocket'], // Polling first prevents immediate WebSocket failure errors during cold-starts
        reconnection: true,
        reconnectionAttempts: 10,
        reconnectionDelay: 4000,
        reconnectionDelayMax: 20000,
        timeout: 20000,
      });

      instance.on('connect', () => {
        // Connected successfully
      });

      instance.on('connect_error', () => {
        // Quietly handle connection errors during server sleeping/wake-up
      });

      // A stale count would keep claiming people are online while the server is unreachable
      instance.on('disconnect', () => setActiveUsers(0));

      instance.on('active_users_update', (users: number) => {
        setActiveUsers(users);
      });

      socketInstance = instance;
      setSocket(instance);
    };

    const idle = 'requestIdleCallback' in window;
    const handle = idle
      ? window.requestIdleCallback(() => void connect(), { timeout: 4000 })
      : window.setTimeout(() => void connect(), 2500);

    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      socketInstance?.disconnect();
    };
  }, []);

  return (
    <SocketContext.Provider value={{ socket, activeUsers }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocketContext = () => useContext(SocketContext);
