import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axios/axiosInstance";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match ❌");
      return;
    }

    try {
      await axiosInstance.post("/api/auth/signup", {
        name: form.name,
        email: form.email,
        password: form.password
      });

      alert("Account created successfully ✅");
      navigate("/login");

    } catch (err) {
      setError(err.response?.data || "Signup failed ❌");
    }
  };

  return (
    <div style={styles.page}>

      <div style={styles.card}>

        {/* ❌ CLOSE BUTTON INSIDE CARD */}
        <button
          style={styles.closeBtn}
          onClick={() => navigate("/")}
        >
          ×
        </button>

        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>
          Join EduCare to get Learning Assistance
        </p>

        <form onSubmit={handleSignup}>

          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            style={styles.input}
            required
          />

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.btn}>
            Create Account
          </button>

        </form>

        <p style={styles.text}>
          Already have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/login")}>
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

/* ================= STYLES ================= */

const styles = {
  page: {
    height: "100vh",
    background: "radial-gradient(circle at top, #0f172a, #020617)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI"
  },

  card: {
    position: "relative",
    width: "380px",
    padding: "38px",
    background: "linear-gradient(145deg, #0f172a, #020617)",
    borderRadius: "20px",
    border: "1px solid #1f2937",
    boxShadow: "0 30px 80px rgba(0,0,0,0.7)",
    color: "#e5e7eb",
    textAlign: "center"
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
    cursor: "pointer",
    lineHeight: "28px"
  },

  title: {
    fontSize: "26px",
    fontWeight: "800",
    marginBottom: "6px"
  },

  subtitle: {
    fontSize: "14px",
    color: "#9ca3af",
    marginBottom: "26px"
  },

  input: {
    width: "100%",
    padding: "12px 14px",
    marginBottom: "14px",
    borderRadius: "10px",
    border: "1px solid #1f2937",
    background: "#020617",
    color: "#e5e7eb",
    fontSize: "14px",
    outline: "none"
  },

  btn: {
    width: "100%",
    padding: "12px",
    background: "#22d3ee",
    border: "none",
    borderRadius: "10px",
    marginTop: "8px",
    fontWeight: "700",
    fontSize: "15px",
    cursor: "pointer",
    boxShadow: "0 10px 30px rgba(34,211,238,0.35)"
  },

  error: {
    color: "#ef4444",
    fontSize: "13px",
    marginBottom: "10px"
  },

  text: {
    marginTop: "18px",
    fontSize: "13px",
    color: "#9ca3af"
  },

  link: {
    color: "#22d3ee",
    cursor: "pointer",
    fontWeight: "600"
  }
};

export default Signup;
