import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axios/axiosInstance";

/* ===== MENU ITEM ===== */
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
      backgroundColor:
        hovered === label ? "rgba(34,211,238,0.15)" : "transparent",
      color: "white"
    }}
  >
    <span>{icon}</span>
    {open && <span>{label}</span>}
  </div>
);

function Profile() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [editing, setEditing] = useState(false);

  /* ===== LOAD PROFILE ===== */
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await axiosInstance.get("/api/users/me");
        setUser(res.data);
        setName(res.data.name);
      } catch {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      }
    };
    loadProfile();
  }, [navigate]);

  const handleSave = async () => {
    try {
      await axiosInstance.put(`/api/users/update/${user.id}`, {
        name,
        password
      });
      alert("Profile updated ✅");
      setEditing(false);
      setPassword("");
    } catch {
      alert("Update failed ❌");
    }
  };

  if (!user) return null;

  return (
    <div style={styles.page}>

      {/* ===== SIDEBAR ===== */}
      <div style={{ ...styles.sidebar, width: open ? 220 : 64 }}>
        <div style={styles.sidebarHeader}>
          <span style={styles.hamburger} onClick={() => setOpen(!open)}>☰</span>
          {open && <h3 style={styles.brand}>EduPredict</h3>}
        </div>

        <div style={styles.menu}>
          {menuItem("Dashboard", () => navigate("/userdashboard"), "📊", open, hovered, setHovered)}
          {menuItem("Assess", () => navigate("/predict"), "🎯", open, hovered, setHovered)}
          {menuItem("Insights", () => navigate("/insights"), "📈", open, hovered, setHovered)}
          {menuItem("Profile", () => {}, "👤", open, hovered, setHovered)}
        </div>

        <div style={styles.sidebarFooter}>
          <button
            style={styles.logoutBtn}
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/");
            }}
          >
            🚪 {open && "Logout"}
          </button>
        </div>
      </div>

      {/* ===== MAIN ===== */}
      <div style={styles.main}>
        <div style={styles.topbar}>
          <h2>My Profile</h2>
        </div>

        <div style={styles.content}>

          {/* PROFILE CARD */}
          <div style={styles.profileCard}>

            {/* Avatar */}
            <div style={styles.avatar}>
              {user.name.charAt(0).toUpperCase()}
            </div>

            <h3 style={styles.username}>{user.name}</h3>
            <p style={styles.email}>{user.email}</p>

            <div style={styles.divider}></div>

            {/* FIELDS */}
            <div style={styles.fieldRow}>
              <span>Full Name</span>
              {editing ? (
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              ) : (
                <b>{user.name}</b>
              )}
            </div>

            <div style={styles.fieldRow}>
              <span>Email</span>
              <b>{user.email}</b>
            </div>

            {editing && (
              <div style={styles.fieldRow}>
                <span>New Password</span>
                <input
                  type="password"
                  placeholder="Leave empty to keep same"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            )}

            {/* ACTIONS */}
            <div style={styles.actions}>
              {!editing ? (
                <button style={styles.editBtn} onClick={() => setEditing(true)}>
                  Edit Profile
                </button>
              ) : (
                <>
                  <button style={styles.saveBtn} onClick={handleSave}>
                    Save Changes
                  </button>
                  <button
                    style={styles.cancelBtn}
                    onClick={() => {
                      setEditing(false);
                      setName(user.name);
                      setPassword("");
                    }}
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: { display: "flex", height: "100vh", fontFamily: "Segoe UI", background: "#f4f6f9" },

  sidebar: { background: "#020617", color: "white", display: "flex", flexDirection: "column" },
  sidebarHeader: { display: "flex", alignItems: "center", padding: "16px" },
  hamburger: { cursor: "pointer", fontSize: "20px", marginRight: "10px" },
  brand: { color: "#22d3ee" },

  menu: { padding: "10px", flex: 1 },
  sidebarFooter: { padding: "12px" },

  logoutBtn: {
    width: "100%",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#22d3ee",
    fontWeight: "600"
  },

  main: { flex: 1, display: "flex", flexDirection: "column" },

  topbar: {
    background: "#fff",
    padding: "18px 28px",
    borderBottom: "1px solid #e5e7eb"
  },

  content: {
    padding: "40px",
    display: "flex",
    justifyContent: "center"
  },

  profileCard: {
    width: "420px",
    background: "#fff",
    borderRadius: "18px",
    padding: "32px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.1)",
    textAlign: "center"
  },

  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "#22d3ee",
    color: "#020617",
    fontSize: "32px",
    fontWeight: "800",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 14px"
  },

  username: { marginBottom: "4px" },
  email: { fontSize: "14px", color: "#6b7280" },

  divider: {
    height: "1px",
    background: "#e5e7eb",
    margin: "24px 0"
  },

  fieldRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "14px",
    fontSize: "14px"
  },

  actions: { marginTop: "24px", display: "flex", gap: "12px", justifyContent: "center" },

  editBtn: {
    background: "#22d3ee",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    fontWeight: "600"
  },

  saveBtn: {
    background: "#16a34a",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px"
  },

  cancelBtn: {
    background: "#e5e7eb",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px"
  }
};

export default Profile;
