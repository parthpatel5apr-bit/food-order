import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./Auth.css";

export default function Login({ setIsAuthenticated, goToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      toast.success("Login Successful 🎉");

      localStorage.setItem("user", JSON.stringify(response.data.user));

      setIsAuthenticated(true);

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid credentials"
      );
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1>Foodies<span>.</span></h1>
        <p>Fresh flavors are just a login away!</p>

        <form onSubmit={handleLogin} autoComplete="off">
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-btn">
            Sign In
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?{" "}
            <span onClick={goToRegister}>Register Now</span>
          </p>
        </div>
      </div>
    </div>
  );
}