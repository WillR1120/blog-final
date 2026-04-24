import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout, darkMode, toggleDarkMode } =
    useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={{ ...styles.nav, ...(darkMode ? styles.darkNav : {}) }}>
      <div style={styles.left}>
        <Link style={styles.logo} to="/">Wills Blog App</Link>
        <Link style={styles.link} to="/posts">Posts</Link>
      </div>

      <div style={styles.right}>
        {/* DARK MODE TOGGLE */}
        <button style={styles.toggle} onClick={toggleDarkMode}>
          {darkMode ? "Light" : "Dark"}
        </button>

        {!user ? (
          <Link style={styles.login} to="/login">
            Login
          </Link>
        ) : (
          <>
            <span style={styles.user}>Hi, {user.username}</span>
            <button style={styles.logoutBtn} onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 20px",
    background: "#111827",
    color: "white",
    alignItems: "center",
  },

  darkNav: {
    background: "#0f172a",
  },

  left: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },

  right: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },

  logo: {
    color: "white",
    fontWeight: "bold",
    textDecoration: "none",
  },

  link: {
    color: "#d1d5db",
    textDecoration: "none",
  },

  login: {
    color: "#93c5fd",
    textDecoration: "none",
  },

  user: {
    color: "#d1d5db",
  },

  logoutBtn: {
    background: "#ef4444",
    border: "none",
    padding: "6px 10px",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
  },

  toggle: {
    background: "#374151",
    border: "none",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};