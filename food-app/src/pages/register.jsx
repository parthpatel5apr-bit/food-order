//pages/register.jsx
import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Register({ setUser, goToLogin }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", formData);
      const user = res.data?.user;

      if (user) {
        const fixedUser = { ...user, _id: user.id };
        localStorage.setItem("user", JSON.stringify(fixedUser));
        if (setUser) setUser(fixedUser);
        
        toast.success("Registration Successful!");
        setTimeout(() => { window.location.href = "/"; }, 1000);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
          <input 
            type="text" placeholder="Full Name" required 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
          />
          <input 
            type="email" placeholder="Email" required 
            onChange={(e) => setFormData({...formData, email: e.target.value})} 
          />
          <input 
            type="password" placeholder="Password" required 
            onChange={(e) => setFormData({...formData, password: e.target.value})} 
          />
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>
        <p>Already have an account? <span className="auth-link" onClick={goToLogin}>Login</span></p>
      </div>
    </div>
  );
}