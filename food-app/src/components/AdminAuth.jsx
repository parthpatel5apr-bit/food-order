import React, { useState } from "react";

const AdminAuth = ({ setTab, setIsAdminAuthenticated }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState(""); // Empty by default
  const [password, setPassword] = useState(""); // Empty by default

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate Login
    localStorage.setItem("adminUser", "true");
    setIsAdminAuthenticated(true);
    setTab("admin-dashboard"); // Navigate after success
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>{isLogin ? "Admin Login" : "Admin Registration"}</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input 
            type="email" 
            placeholder="Admin Email" 
            style={styles.input} 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            style={styles.input} 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          <button type="submit" style={styles.btn}>Enter Dashboard</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  page: { height: "90vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#1a1c20" },
  card: { width: "450px", padding: "50px", background: "rgba(255, 255, 255, 0.05)", borderRadius: "24px", border: "1px solid rgba(255,255,255,0.1)", textAlign: "center" },
  title: { color: "#ff4d4d", marginBottom: "30px", fontSize: "2rem" },
  form: { display: "flex", flexDirection: "column", gap: "20px" },
  input: { padding: "14px", borderRadius: "10px", background: "#2c3038", color: "white", border: "1px solid #3d424a" },
  btn: { padding: "14px", borderRadius: "10px", border: "none", background: "#b30000", color: "white", fontWeight: "bold", cursor: "pointer" }
};

export default AdminAuth;