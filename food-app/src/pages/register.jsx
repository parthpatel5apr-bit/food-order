import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Register({ goToLogin }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user" // Default role
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Sending role as part of the body to match your dropdown in image
      await axios.post("http://localhost:5000/api/auth/register", form);
      toast.success("Registration successful! Please login.");
      goToLogin();
    } catch (err) {
      // Handling the 'User already exists' error shown in your console
      const errorMsg = err.response?.data?.message || "Registration failed";
      toast.error(errorMsg);
      console.error("Registration Error:", err.response?.data);
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        
        {/* Role Selector to avoid 400 Bad Request if role is missing */}
        <select name="role" value={form.role} onChange={handleChange} className="auth-select">
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="delivery">Delivery</option>
        </select>

        <button type="submit">Register</button>
      </form>
      <p>Already have account? <span className="link" onClick={goToLogin}>Login</span></p>
    </div>
  );
}