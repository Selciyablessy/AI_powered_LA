import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axios/axiosInstance";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axiosInstance.post("/api/auth/login", {
        email,
        password
      });

      // ✅ backend returns only token
      localStorage.setItem("token", response.data.token);

      navigate("/userdashboard");

    } catch (err) {
      setError("Invalid email or password ❌");
    }
  };

  return (
    <div style={styles.page}>

      {/* Glow */}
      <div style={styles.bgGlow}></div>

      <motion.div
        style={styles.card}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        {/* Close */}
        <motion.button
          style={styles.closeBtn}
          onClick={() => navigate("/")}
          whileHover={{ scale: 1.1 }}
        >
          ×
        </motion.button>

        {/* Logo */}
        <div style={styles.logoBox}>
          <h1 style={styles.logo}>EduCare</h1>
        </div>

        <p style={styles.subtitle}>
AI-Powered Personalized Learning Assistant        </p>

        {/* FORM */}
        <form style={styles.form} onSubmit={handleLogin}>
          <motion.input
            type="email"
            placeholder="Email"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            whileFocus={{ scale: 1.02 }}
          />

          <motion.input
            type="password"
            placeholder="Password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            whileFocus={{ scale: 1.02 }}
          />

          {error && (
            <p style={{ color: "#ef4444", fontSize: "13px" }}>{error}</p>
          )}

          <motion.button
            type="submit"
            style={styles.loginBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.button>
        </form>

        <div style={styles.links}>
          <span
            style={styles.link}
            onClick={() => navigate("/signup")}
          >
            Create Account
          </span>
        </div>

      </motion.div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    height: "100vh",
    background: "radial-gradient(circle at top, #0f172a, #020617)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI",
    color: "#e5e7eb",
    position: "relative",
    overflow: "hidden"
  },

  bgGlow: {
    position: "absolute",
    width: "420px",
    height: "420px",
    background: "radial-gradient(circle, rgba(34,211,238,0.25), transparent 70%)",
    top: "-120px",
    left: "50%",
    transform: "translateX(-50%)",
    filter: "blur(70px)"
  },

  card: {
    width: "380px",
    padding: "40px",
    borderRadius: "22px",
    background: "linear-gradient(145deg, #0f172a, #020617)",
    border: "1px solid #1f2937",
    boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
    textAlign: "center",
    position: "relative",
    zIndex: 2
  },

  closeBtn: {
    position: "absolute",
    top: "18px",
    right: "18px",
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    background: "rgba(31,41,55,0.6)",
    border: "1px solid #374151",
    color: "#9ca3af",
    fontSize: "20px",
    cursor: "pointer"
  },

  logoBox: {
    marginBottom: "8px"
  },

  logo: {
    fontSize: "24px",
    fontWeight: "800",
    color: "#22d3ee"
  },

  subtitle: {
    fontSize: "14px",
    color: "#9ca3af",
    marginBottom: "28px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },

  input: {
    background: "#020617",
    border: "1px solid #1f2937",
    padding: "12px 14px",
    borderRadius: "10px",
    color: "#e5e7eb",
    fontSize: "14px",
    outline: "none"
  },

  loginBtn: {
    marginTop: "10px",
    background: "#22d3ee",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    color: "#020617",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 10px 30px rgba(34,211,238,0.35)"
  },

  links: {
    marginTop: "20px",
    fontSize: "13px",
    color: "#9ca3af"
  },

  link: {
    cursor: "pointer",
    color: "#22d3ee",
    fontWeight: "600"
  }
};

export default Login;
