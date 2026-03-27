import React from "react";

const AdminDropdown = ({ setTab }) => {
  return (
    <div style={styles.container}>
      <div style={styles.title}>Admin Access</div>
      <div style={styles.item} onClick={() => setTab("admin-auth")}>
        🔑 <span>Login / Register</span>
      </div>
      <div style={styles.divider}></div>
      <div style={styles.footer}>Authorized Personnel Only</div>
    </div>
  );
};

const styles = {
  container: { position: "absolute", top: "45px", right: "0", width: "200px", background: "rgba(20, 20, 20, 0.95)", backdropFilter: "blur(12px)", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 10px 30px rgba(0,0,0,0.5)", overflow: "hidden", zIndex: 1001 },
  title: { padding: "12px 15px", fontSize: "11px", color: "#666", textTransform: "uppercase", letterSpacing: "1px" },
  item: { padding: "12px 15px", display: "flex", alignItems: "center", gap: "10px", color: "#eee", cursor: "pointer", fontSize: "14px", transition: "0.2s" },
  divider: { height: "1px", background: "rgba(255,255,255,0.1)" },
  footer: { padding: "10px 15px", fontSize: "10px", color: "#ff4d4d", fontStyle: "italic" }
};

export default AdminDropdown;