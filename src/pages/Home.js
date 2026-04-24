import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Home() {
  const navigate = useNavigate();
  const { darkMode } = useContext(AuthContext);

  return (
    <div
      style={{
        ...styles.page,
        background: darkMode
          ? "linear-gradient(135deg, #0f172a, #111827)"
          : "linear-gradient(135deg, #eef2ff, #f1f5f9)",
      }}
    >
      <div style={styles.heroCard}>
        <h1 style={styles.title}>Wills Blog App</h1>

        <p style={styles.subtitle}>
          A simple blogging platform where you can read posts, share ideas,
          and engage through comments.
        </p>

        <div style={styles.features}>
          <div style={styles.featureBox}>Login System</div>
          <div style={styles.featureBox}>Interactive Comments</div>
          <div style={styles.featureBox}>Create Blog Posts</div>
        </div>

        <div style={styles.buttonRow}>
          <button
            style={styles.primaryButton}
            onClick={() => navigate("/login")}
          >
            Get Started
          </button>

          <button
            style={styles.secondaryButton}
            onClick={() => navigate("/posts")}
          >
            Explore Posts
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "90vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    transition: "0.3s",
  },

  heroCard: {
    maxWidth: "600px",
    background: "white",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  title: {
    fontSize: "2.8rem",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "1.1rem",
    color: "#555",
    marginBottom: "25px",
    lineHeight: "1.5",
  },

  features: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "25px",
  },

  featureBox: {
    background: "#f8fafc",
    padding: "10px 12px",
    borderRadius: "8px",
    fontSize: "0.9rem",
    color: "#333",
  },

  buttonRow: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  },

  primaryButton: {
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    background: "#4f46e5",
    color: "white",
    cursor: "pointer",
  },

  secondaryButton: {
    padding: "10px 18px",
    borderRadius: "8px",
    border: "2px solid #4f46e5",
    background: "transparent",
    color: "#4f46e5",
    cursor: "pointer",
  },
};