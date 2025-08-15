import React, { useState, useRef, useEffect } from "react";
import Message from "./Message";
import { sendMessage } from "../api";

const ChatWindow = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: input }]);
    setLoading(true);
    setError("");
    try {
      const reply = await sendMessage(input);
      setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Sorry, I couldn't get a reply. Please try again later." }
      ]);
      setError("Failed to get a reply from the server.");
    }
    setLoading(false);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      width: "100vw",
      background: "#12122b",
      padding: "20px",
      boxSizing: "border-box"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        height: "80vh",
        width: "100%",
        maxWidth: "500px",
        borderRadius: "16px",
        background: "#1e1e38",
        boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
        padding: "16px",
      }}>
        <div style={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          padding: "8px"
        }}>
          {messages.map((msg, idx) => (
            <Message key={idx} role={msg.role} text={msg.text} />
          ))}
          {loading && <Message role="assistant" text="..." />}
          <div ref={chatEndRef}></div>
        </div>

        {error && (
          <div style={{
            color: "#ff6b6b",
            margin: "8px 0",
            textAlign: "center",
            fontWeight: "bold"
          }}>
            {error}
          </div>
        )}

        <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
          <input
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: "24px",
              border: "none",
              outline: "none",
              background: "#2a2a4d",
              color: "#fff",
              fontSize: "14px"
            }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            disabled={loading}
          />
          <button
            style={{
              padding: "12px 20px",
              borderRadius: "24px",
              background: "#4cafef",
              color: "#fff",
              fontWeight: "bold",
              border: "none",
              cursor: loading ? "not-allowed" : "pointer"
            }}
            onClick={handleSend}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
