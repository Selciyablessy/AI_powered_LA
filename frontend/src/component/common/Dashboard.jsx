import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const workingRef = useRef(null);
  const platformRef = useRef(null);
  const aboutRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={styles.page}>

      {/* ================= HEADER ================= */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <h2 style={styles.logo}> EduCare</h2>

          <nav style={styles.nav}>
            <span style={styles.navItem} onClick={() => scrollToSection(workingRef)}>Working</span>
            <span style={styles.navItem} onClick={() => scrollToSection(platformRef)}>Platform</span>
            <span style={styles.navItem} onClick={() => scrollToSection(aboutRef)}>About</span>
          </nav>

          <div style={styles.authButtons}>
            <button style={styles.loginBtn} onClick={() => navigate("/login")}>Login</button>
            <button style={styles.signupBtn} onClick={() => navigate("/signup")}>Sign Up</button>
          </div>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div>
            <h1 style={styles.heroTitle}>
              EduCare – AI Powered Learning Assistance
            </h1>
            <p style={styles.heroText}>
              An intelligent platform that analyzes student learning behavior
              and provides personalized academic guidance using AI.
            </p>

            <div style={styles.heroActions}>
              <button
                style={styles.primaryBtn}
                onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                onClick={() => navigate("/signup")}
              >
                Start Learning
              </button>

              <button
                style={styles.outlineBtn}
                onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                onClick={() => navigate("/login")}
              >
                View Dashboard
              </button>
            </div>
          </div>

          <div
            style={styles.heroCard}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-10px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <h3>🤖 AI Insight</h3>
            <p>
              EduCare continuously tracks progress and adapts learning
              recommendations in real time.
            </p>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section style={styles.previewSection}>
        <div style={styles.previewGrid}>
          {[
            { value: "90%", label: "Learning Accuracy" },
            { value: "2x", label: "Faster Understanding" },
            { value: "65%", label: "Performance Boost" }
          ].map((item, i) => (
            <div
              key={i}
              style={styles.statCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 0 25px rgba(34,211,238,0.8)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.05)";
              }}
            >
              <h2>{item.value}</h2>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section ref={workingRef} style={styles.processSection}>
        <h2 style={styles.sectionTitle}>How EduCare Works</h2>

        <div style={styles.processFlow}>
          {[
            { step: "1", title: "Collect Learning Data", text: "Attendance, marks, study habits." },
            { step: "2", title: "AI Analysis", text: "Detect strengths and learning gaps." },
            { step: "3", title: "Personalized Guidance", text: "Smart recommendations for improvement." },
            { step: "4", title: "Continuous Support", text: "Adaptive learning assistance." }
          ].map((item, i) => (
            <div
              key={i}
              style={styles.processStep}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(99,102,241,0.7)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
              }}
            >
              <span style={styles.stepCircle}>{item.step}</span>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= VALUE ================= */}
      <section ref={platformRef} style={styles.valueSection}>
        <h2 style={styles.sectionTitle}>Why Choose EduCare</h2>

        <div style={styles.valueGrid}>
          {[
            { title: "🎯 Problem", text: "No personalized learning support." },
            { title: "🧠 AI Solution", text: "Smart, adaptive learning guidance." },
            { title: "🌟 Outcome", text: "Confident and successful learners." }
          ].map((item, i) => (
            <div
              key={i}
              style={styles.valueCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.04)";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(34,211,238,0.8)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
              }}
            >
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section style={styles.ctaSection}>
        <h2>Empower Learning with AI</h2>
        <p>Personalized learning assistance powered by EduCare.</p>
        <button
          style={styles.primaryBtn}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          onClick={() => navigate("/login")}
        >
          Get Started
        </button>
      </section>

      {/* ================= FOOTER ================= */}
      <footer ref={aboutRef} style={styles.footer}>
        <p>🎓 EduCare – AI Powered Learning Assistance Platform</p>
        <p>Built to guide students with intelligent academic support.</p>
        <p style={{ fontSize: "12px", opacity: 0.7 }}>
          © 2026 | React & Spring Boot
        </p>
      </footer>

    </div>
  );
};

/* ================= STYLES ================= */
const styles = {
  page: { fontFamily: "Segoe UI, sans-serif", backgroundColor: "#f9fafb", minHeight: "100vh" },

  header: {
    backgroundColor: "#020617",
    color: "#22d3ee",
    padding: "8px 40px",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxShadow: "0 0 12px rgba(34,211,238,0.4)"
  },

  headerInner: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  logo: { fontWeight: "700" },
  nav: { display: "flex", gap: "20px" },
  navItem: { cursor: "pointer" },

  authButtons: { display: "flex", gap: "10px" },
  loginBtn: { background: "transparent", border: "1px solid #22d3ee", color: "#22d3ee", borderRadius: "8px" },
  signupBtn: { background: "#22d3ee", borderRadius: "8px", fontWeight: "600" },

  hero: { background: "linear-gradient(135deg,#020617,#0f172a)", padding: "80px 40px", color: "white" },
  heroInner: { display: "grid", gridTemplateColumns: "2fr 1fr", gap: "40px" },
  heroTitle: { fontSize: "40px" },
  heroText: { fontSize: "18px", color: "#c7d2fe" },
  heroActions: { display: "flex", gap: "14px" },

  heroCard: {
    background: "rgba(15,23,42,0.7)",
    padding: "24px",
    borderRadius: "16px",
    transition: "0.3s"
  },

  primaryBtn: {
    background: "#22d3ee",
    border: "none",
    padding: "12px 22px",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "0.3s"
  },

  outlineBtn: {
    background: "transparent",
    border: "1px solid #22d3ee",
    padding: "12px 22px",
    borderRadius: "10px",
    color: "#22d3ee",
    transition: "0.3s"
  },

  previewSection: { padding: "50px 40px" },
  previewGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "20px" },

  statCard: {
    background: "#f8fafc",
    padding: "22px",
    borderRadius: "14px",
    textAlign: "center",
    transition: "0.3s"
  },

  processSection: { padding: "70px 40px" },
  sectionTitle: { textAlign: "center", marginBottom: "40px" },
  processFlow: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "25px" },

  processStep: {
    background: "#fff",
    padding: "26px",
    borderRadius: "16px",
    textAlign: "center",
    transition: "0.3s"
  },

  stepCircle: {
    background: "#22d3ee",
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    lineHeight: "36px",
    display: "inline-block"
  },

  valueSection: { background: "#f1f5f9", padding: "70px 40px" },
  valueGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "25px" },

  valueCard: {
    background: "#fff",
    padding: "26px",
    borderRadius: "16px",
    transition: "0.3s"
  },

  ctaSection: { background: "#020617", color: "white", padding: "70px 20px", textAlign: "center" },
  footer: { background: "#08172a", color: "#97cdf7", padding: "20px", textAlign: "center" }
};

export default Dashboard;
