import { createContext, useEffect, useState, useContext, useCallback, useRef } from 'react';
import { io } from 'socket.io-client';
import { AuthContext } from './AuthContext';

export const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [socket, setSocket] = useState(null);
  const [alerts, setAlerts] = useState([]);

  // Use refs to avoid stale closures
  const socketRef = useRef(null);
  const userRef = useRef(user);

  // Update userRef when user changes (outside render)
  useEffect(() => {
    userRef.current = user;
  }, [user]);

  // Get socket URL from environment variable, fallback to relative for local dev
  const socketUrl = import.meta.env.VITE_SOCKET_URL || '';

  const joinCity = useCallback((city) => {
    if (socketRef.current && city) {
      socketRef.current.emit('join_city', city);
    }
  }, []);

  useEffect(() => {
    // Use configured socket URL or relative URL for local development
    const newSocket = io(socketUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 20000
    });

    socketRef.current = newSocket;
    // Use setTimeout to avoid synchronous setState in effect
    setTimeout(() => setSocket(newSocket), 0);

    newSocket.on('connect', () => {
      console.log('Socket connected:', newSocket.id);
      if (userRef.current && userRef.current.city) {
        newSocket.emit('join_city', userRef.current.city);
      }
    });

    newSocket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
    });

    newSocket.on('connect_error', (error) => {
      console.error('Socket connection error:', error.message);
    });

    newSocket.on('emergency_alert', (data) => {
      setAlerts((prev) => [data, ...prev.slice(0, 49)]); // Keep max 50 alerts
    });

    newSocket.on('new_notification', (data) => {
      setAlerts((prev) => [data, ...prev.slice(0, 49)]); // Keep max 50 alerts
    });

    return () => newSocket.close();
  }, [socketUrl]);

  // Re-join city room when user's city changes
  useEffect(() => {
    joinCity(user?.city);
  }, [joinCity, user?.city]);

  const clearAlerts = useCallback(() => setAlerts([]), []);

  return (
    <SocketContext.Provider value={{ socket, alerts, clearAlerts }}>
      {children}
    </SocketContext.Provider>
  );
};
