import { useEffect, useRef, useState } from "react";

export const WsChat: React.FC = () => {
  const [room, setRoom] = useState<string>("room1");
  const [message, setMessage] = useState<string>("");
  const [log, setLog] = useState<string[]>([]);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    // Fermer l'ancienne connexion si elle existe
    if (socketRef.current) {
      socketRef.current.close();
    }

    // Nouvelle connexion WebSocket
    const socket = new WebSocket(`ws://localhost:8000/ws/${room}`);
    socketRef.current = socket;

    socket.onopen = () => addLog(`✅ Connecté à la room: ${room}`);
    socket.onmessage = (event: MessageEvent) => addLog(`💬 ${event.data}`);
    socket.onclose = () => addLog(`❌ Déconnecté de la room: ${room}`);
    socket.onerror = () => addLog(`⚠️ Erreur WebSocket`);

    return () => {
      socket.close();
    };
  }, [room]);

  const addLog = (msg: string) => {
    setLog((prev) => [...prev, msg]);
  };

  const handleSend = () => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(message);
      setMessage("");
    } else {
      addLog("🚫 Connexion non active.");
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>🧪 WebSocket Chat (TypeScript)</h2>

      <div style={{ marginBottom: 10 }}>
        <label>
          Room:{" "}
          <input
            type="text"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            style={{ marginRight: 10 }}
          />
        </label>
      </div>

      <div style={{ marginBottom: 10 }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message..."
          style={{ width: "60%", marginRight: 10 }}
        />
        <button onClick={handleSend}>📤 Envoyer</button>
      </div>

      <textarea
        value={log.join("\n")}
        readOnly
        style={{ width: "100%", height: 200 }}
      />
    </div>
  );
};

export default WsChat;
