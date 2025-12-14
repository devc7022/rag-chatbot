import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

const backendURL = "http://127.0.0.1:8000";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    const queryText = input;
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(`${backendURL}/chat`, { query: queryText });

      const botMsg = {
        sender: "bot",
        text: res.data.response || "No response received.",
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Error connecting to backend." },
      ]);
    }

    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.header}>✨ RAG Chatbot</h2>

        <div style={styles.chatBox}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                ...styles.messageRow,
                justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  ...styles.bubble,
                  ...(msg.sender === "user"
                    ? styles.userBubble
                    : styles.botBubble),
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div style={{ ...styles.messageRow, justifyContent: "flex-start" }}>
              <div style={{ ...styles.bubble, ...styles.botBubble }}>
                <div style={styles.typingDots}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        <div style={styles.inputArea}>
          <textarea
            style={styles.textarea}
            placeholder="Type your question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
          />

          <button style={styles.sendBtn} onClick={sendMessage}>
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #0f0f0f, #1c1c1c, #2a2a2a)",
    fontFamily: "'Inter', sans-serif",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 650,
    height: "90vh",
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(12px)",
    borderRadius: 20,
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
    display: "flex",
    flexDirection: "column",
    padding: 20,
  },

  header: {
    textAlign: "center",
    marginBottom: 15,
    fontSize: 24,
    color: "#fff",
  },

  chatBox: {
    flex: 1,
    overflowY: "auto",
    paddingRight: 10,
    paddingLeft: 5,
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },

  messageRow: {
    display: "flex",
    width: "100%",
  },

  bubble: {
    padding: "12px 16px",
    borderRadius: 16,
    maxWidth: "75%",
    fontSize: 15,
    lineHeight: 1.4,
    whiteSpace: "pre-wrap",
  },

  userBubble: {
    background: "linear-gradient(135deg, #6366f1, #4338ca)",
    color: "white",
    borderBottomRightRadius: 4,
    boxShadow: "0 4px 12px rgba(99,102,241,0.4)",
  },

  botBubble: {
    background: "rgba(255,255,255,0.1)",
    color: "white",
    borderBottomLeftRadius: 4,
    border: "1px solid rgba(255,255,255,0.15)",
  },

  inputArea: {
    marginTop: 10,
    display: "flex",
    gap: 10,
  },

  textarea: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    background: "rgba(255,255,255,0.07)",
    border: "1px solid rgba(255,255,255,0.2)",
    color: "white",
    fontSize: 15,
    resize: "none",
    outline: "none",
  },

  sendBtn: {
    width: 55,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #6366f1, #4338ca)",
    border: "none",
    color: "white",
    fontSize: 22,
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(99,102,241,0.5)",
  },

  typingDots: {
    display: "flex",
    gap: 6,
  },

  "@keyframes blink": {
    "0%": { opacity: 0.2 },
    "50%": { opacity: 1 },
    "100%": { opacity: 0.2 },
  },
};

export default App;
