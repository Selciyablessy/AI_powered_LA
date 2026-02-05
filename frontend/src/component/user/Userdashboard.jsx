import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Userdashboard = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [language, setLanguage] = useState("English");

  /* ================= JAVA CONTENT ================= */
  const javaContent = {
    English: {
      title: "Java Basics",
      description:
        "Java is an object-oriented, platform-independent programming language used in backend, mobile and enterprise development."
    },
    Tamil: {
      title: "ஜாவா அடிப்படைகள்",
      description:
        "ஜாவா ஒரு Object-Oriented மற்றும் Platform Independent Programming Language ஆகும்."
    },
    Hindi: {
      title: "जावा की मूल बातें",
      description:
        "जावा एक Object-Oriented और Platform Independent Programming Language है।"
    }
  };

  /* ================= LANGUAGE BASED VIDEOS ================= */
  const videoData = {
    English: [
      { title: "Java Full Course", url: "https://www.youtube.com/embed/eIrMbAQSU34" },
      { title: "Java OOPS", url: "https://www.youtube.com/embed/pTB0EiLXUC8" },
      { title: "Java Collections", url: "https://www.youtube.com/embed/GoXwIVyNvX0" }
    ],
    Tamil: [
      { title: "Java Tamil Tutorial", url: "https://www.youtube.com/embed/IT2durkDCXM?si=V3JgOqKOkGvSP6bY" },
      { title: "Java OOPS Tamil", url: "https://www.youtube.com/embed/8cm1x4bC610" },
      { title: "Java Collections Tamil", url: "https://www.youtube.com/embed/Nf9zgJeWjxg?si=cpSL5fteK4TwxlFC" }
    ],
    Hindi: [
      { title: "Java Full Course Hindi", url: "https://www.youtube.com/embed/ntLJmHOJ0ME" },
      { title: "Java OOPS Hindi", url: "https://www.youtube.com/embed/32DLasxoOiM" },
      { title: "Java Collections Hindi", url: "https://www.youtube.com/embed/rzA7UJ-hQn4?si=z5eF0RKS3suSZD4R" }
    ]
  };

  return (
    <div style={styles.page}>
      
      {/* ================= SIDEBAR ================= */}
      <div style={{ ...styles.sidebar, width: open ? "220px" : "64px" }}>
        <div style={styles.sidebarHeader}>
          <span style={styles.hamburger} onClick={() => setOpen(!open)}>☰</span>
          {open && <h3 style={styles.brand}>EduCare</h3>}
        </div>

        <div style={styles.menu}>
          {menuItem("Dashboard", () => navigate("/userdashboard"), "📊", open, hovered, setHovered)}
          {menuItem("AI Learning Chatbot", () => navigate("/predict"), "🤖", open, hovered, setHovered)}
          {menuItem("Java Quiz", () => navigate("/analytics"), "🧠", open, hovered, setHovered)}
        </div>
        <div style={styles.sidebarFooter}>
  {menuItem("Logout", () => navigate("/"), "🚪", open, hovered, setHovered)}
</div>


      </div>

      {/* ================= MAIN ================= */}
      <div style={styles.main}>
        
        {/* TOP BAR */}
        <div style={styles.topbar}>
          <h2>Java Learning Dashboard</h2>

          {/* SMALL DROPDOWN */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={styles.dropdown}
          >
            <option>English</option>
            <option>Tamil</option>
            <option>Hindi</option>
          </select>
        </div>

        {/* CONTENT */}
        <div style={styles.content}>
          
          {/* THEORY */}
          <div style={styles.learningCard}>
            <h2>{javaContent[language].title}</h2>
            <p>{javaContent[language].description}</p>
          </div>

          {/* VIDEO SECTION */}
          <h2 style={{ marginTop: "30px" }}>📺 Learning Videos ({language})</h2>

          <div style={styles.videoGrid}>
            {videoData[language].map((video, index) => (
              <div key={index} style={styles.videoCard}>
                <iframe
                  width="100%"
                  height="180"
                  src={video.url}
                  title={video.title}
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
                <p>{video.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================= MENU ITEM ================= */
const menuItem = (label, onClick, icon, open, hovered, setHovered) => (
  <div
    onClick={onClick}
    onMouseEnter={() => setHovered(label)}
    onMouseLeave={() => setHovered(null)}
    style={{
      ...styles.menuItem,
      backgroundColor: hovered === label ? "rgba(34,211,238,0.1)" : "transparent"
    }}
  >
    <span>{icon}</span>
    {open && <span>{label}</span>}
  </div>
);


/* ================= STYLES ================= */
const styles = {
  page: {
    display: "flex",
    height: "100vh",
    fontFamily: "Segoe UI",
    backgroundColor: "#f4f6f9"
  },

sidebar: {
  backgroundColor: "#020617",
  color: "white",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between"   // ⭐ THIS LINE
},
sidebarFooter: {
  padding: "10px",
  borderTop: "1px solid rgba(255,255,255,0.1)"
},

  sidebarHeader: { padding: "16px" },
  hamburger: { cursor: "pointer", fontSize: "20px" },
  brand: { color: "#22d3ee" },
  menu: { padding: "10px" },

  menuItem: {
    display: "flex",
    gap: "12px",
    padding: "12px",
    borderRadius: "10px",
    cursor: "pointer",
    color: "white"
  },
  menu: {
  padding: "10px",
  flex: 1
},


  main: { flex: 1, display: "flex", flexDirection: "column" },

  topbar: {
    backgroundColor: "#fff",
    padding: "14px 24px",
    borderBottom: "1px solid #e5e7eb",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  /* SMALL DROPDOWN */
  dropdown: {
    padding: "6px 10px",
    borderRadius: "6px",
    fontSize: "13px",
    width: "120px"
  },

  content: { padding: "25px", overflowY: "auto" },

  learningCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb"
  },

  videoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px"
  },

  videoCard: {
    backgroundColor: "white",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb"
  }
};

export default Userdashboard;
