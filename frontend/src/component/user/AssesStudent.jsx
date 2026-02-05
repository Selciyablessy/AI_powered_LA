import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

/* ================= MENU ITEM ================= */
const menuItem = (label, onClick, icon, open, hovered, setHovered) => (
  <div
    onClick={onClick}
    onMouseEnter={() => setHovered(label)}
    onMouseLeave={() => setHovered(null)}
    style={{
      display: "flex",
      gap: "12px",
      padding: "12px",
      borderRadius: "10px",
      cursor: "pointer",
      backgroundColor: hovered === label ? "rgba(34,211,238,0.1)" : "transparent",
      color: "white"
    }}
  >
    <span style={{ minWidth: "24px" }}>{icon}</span>
    {open && <span>{label}</span>}
  </div>
);
/* ============================================ */

const AssessStudent = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hi! I’m EduCare AI. Ask me anything about Java (OOPS, JVM, Collections, etc.)"
    }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const chatEndRef = useRef(null);

 useEffect(() => {
  if (chatEndRef.current) {
    chatEndRef.current.scrollIntoView({ behavior: "smooth" });
  }
}, [messages, typing]);

  /* ================= SIMPLE JAVA AI LOGIC ================= */
  
  /* ================= SEND MESSAGE ================= */
  const sendMessage = async () => {
  if (!input.trim()) return;

  const userMsg = { sender: "user", text: input };
  setMessages((prev) => [...prev, userMsg]);
  setInput("");
  setTyping(true);

  try {
    const res = await fetch("http://localhost:5001/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: userMsg.text
      })
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: data.reply }
    ]);
  } catch (err) {
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: "⚠️ AI server not running (Python backend)" }
    ]);
  }

  setTyping(false);
};


  return (
    <div style={styles.page}>

      {/* SIDEBAR */}
      <div style={{ ...styles.sidebar, width: open ? "220px" : "64px" }}>
        <div style={styles.sidebarHeader}>
          <span style={styles.hamburger} onClick={() => setOpen(!open)}>☰</span>
          {open && <h3 style={styles.brand}>EduCare</h3>}
        </div>

        <div style={styles.menu}>
          {menuItem("Dashboard", () => navigate("/userdashboard"), "📊", open, hovered, setHovered)}
          {menuItem("AI Chatbot", () => navigate("/predict"), "🤖", open, hovered, setHovered)}
          {menuItem("Java Quiz", () => navigate("/analytics"), "🧠", open, hovered, setHovered)}
        </div>

        <div style={styles.sidebarFooter}>
          <button style={styles.logoutBtn} onClick={() => navigate("/")}>
            🚪 {open && "Logout"}
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div style={styles.main}>
        <div style={styles.topbar}>
          <h2>🤖 Java Learning Assistant</h2>
          <span style={styles.userText}>Ask doubts • Revise concepts • Learn Java</span>
        </div>

        {/* CHAT AREA */}
        <div style={styles.chatContainer}>
          <div style={styles.chatBox}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  ...styles.message,
                  alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                  backgroundColor: msg.sender === "user" ? "#22d3ee" : "#e5e7eb",
                  color: msg.sender === "user" ? "#020617" : "#020617"
                }}
              >
                {msg.text}
              </div>
            ))}

            {typing && (
              <div style={styles.typing}>EduCare AI is typing...</div>
            )}

            <div ref={chatEndRef}></div>
          </div>

          {/* INPUT */}
          <div style={styles.inputBar}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a Java question..."
              style={styles.chatInput}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button style={styles.sendBtn} onClick={sendMessage}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================= STYLES ================= */
const styles = {
  page: { display: "flex", height: "100vh", backgroundColor: "#f4f6f9", fontFamily: "Segoe UI" },
  sidebar: { backgroundColor: "#020617", color: "white", display: "flex", flexDirection: "column" },
  sidebarHeader: { display: "flex", alignItems: "center", padding: "16px" },
  hamburger: { cursor: "pointer", fontSize: "20px", marginRight: "10px" },
  brand: { color: "#22d3ee" },
  menu: { padding: "10px", flex: 1 },
  sidebarFooter: { padding: "12px" },
  logoutBtn: { width: "100%", backgroundColor: "#22d3ee", border: "none", padding: "8px", borderRadius: "8px" },

main: {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  height: "100vh",
  overflow: "hidden"
},
  topbar: { backgroundColor: "#fff", padding: "14px 24px", borderBottom: "1px solid #e5e7eb" },
  userText: { fontSize: "14px", color: "#6b7280" },

chatContainer: {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  padding: "20px",
  height: "100%",
  overflow: "hidden"
},
chatBox: {
  flex: 1,
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  paddingRight: "6px"
},

  message: {
    maxWidth: "65%",
    padding: "12px 16px",
    borderRadius: "14px",
    fontSize: "14px"
  },

  typing: { fontSize: "12px", color: "#6b7280", marginLeft: "6px" },

  inputBar: {
    display: "flex",
    gap: "10px",
    paddingTop: "10px",
    borderTop: "1px solid #e5e7eb"
  },

  chatInput: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1"
  },

  sendBtn: {
    backgroundColor: "#22d3ee",
    border: "none",
    padding: "12px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600"
  }
};

export default AssessStudent;
