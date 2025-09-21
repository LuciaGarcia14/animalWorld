import React, { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000", {
  withCredentials: true,
});

const Chat = ({ user, selectedUser }) => {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const roomId =
    user && selectedUser
      ? [user._id, selectedUser._id].sort().join("_")
      : null;

  // 📡 Conectar sala
  useEffect(() => {
    if (!roomId) return;

    console.log("📡 Conectando a sala:", roomId);
    socket.emit("join_room", roomId);

    // Escuchar mensajes
    socket.on("receive_message", (msg) => {
      console.log("📩 Mensaje recibido del socket:", msg);
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, [roomId]);

  // 🚀 Enviar mensaje
  const handleSendMessage = () => {
    if (!text.trim()) {
      console.warn("⚠️ Intento de enviar mensaje vacío");
      return;
    }

    if (!roomId || !user || !selectedUser) {
      console.error("❌ Faltan datos para enviar mensaje:", {
        roomId,
        user,
        selectedUser,
      });
      return;
    }

    const newMessage = {
      roomId,
      sender: user._id,
      receiver: selectedUser._id,
      text,
    };

    console.log("🚀 Emitiendo send_message con:", newMessage);
    socket.emit("send_message", newMessage);

    // Lo pintamos en el chat local también
    setMessages((prev) => [...prev, { ...newMessage, _id: Date.now() }]);
    setText("");
  };

  return (
    <div>
      <h2>
        Chat con {selectedUser?.name} ({selectedUser?.role})
      </h2>

      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        {messages.length === 0 ? (
          <p>No hay mensajes todavía. ¡Empieza la conversación!</p>
        ) : (
          messages.map((msg) => (
            <p key={msg._id || Math.random()}>
              <b>
                {msg.sender === user._id ? "Tú" : selectedUser?.name}:
              </b>{" "}
              {msg.text}
            </p>
          ))
        )}
      </div>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribe un mensaje"
      />
      <button onClick={handleSendMessage}>Enviar</button>
    </div>
  );
};

export default Chat;
