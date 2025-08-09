import { useEffect, useRef, useState } from "react";

type MessageHandler = (data: any) => void;

export const useSocket = (room: string, onMessage: MessageHandler) => {
  const socketRef = useRef<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const reconnectAttempts = useRef(0);
  const reconnectTimeout = useRef<NodeJS.Timeout | null>(null);

  const connect = () => {
    const socket = new WebSocket(`ws://localhost:8000/ws/run-test/${room}`);
    socketRef.current = socket;

    socket.onopen = () => {
      setIsConnected(true);
      reconnectAttempts.current = 0;
      console.log("✅ WebSocket connecté");
    };

    socket.onmessage = (event) => {
      onMessage(event.data);
    };

    socket.onclose = () => {
      setIsConnected(false);
      console.log("⚠️ WebSocket déconnecté");

      attemptReconnect();
    };

    socket.onerror = (error) => {
      console.error("❌ WebSocket erreur", error);
      socket.close(); // Forcer onclose
    };
  };

  const attemptReconnect = () => {
    if (reconnectTimeout.current) clearTimeout(reconnectTimeout.current);

    const delay = Math.min(10000, 1000 * 2 ** reconnectAttempts.current); // max 10s
    reconnectAttempts.current += 1;

    console.log(`⏳ Tentative de reconnexion dans ${delay / 1000}s...`);

    reconnectTimeout.current = setTimeout(() => {
      connect();
    }, delay);
  };

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimeout.current) clearTimeout(reconnectTimeout.current);
      socketRef.current?.close();
    };
  }, [room]);

  const sendMessage = (data: any) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify(data));
    } else {
      console.warn("⚠️ WebSocket non connecté");
    }
  };

  return { sendMessage, isConnected };
};
