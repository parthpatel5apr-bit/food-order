//pages/login.jsx
import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Login({ setUser, goToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); // ✅ missing earlier

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      return toast.error("Please fill all fields");
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      console.log("Login API response:", res.data);

      const user = res.data?.user;

      // 🔥 FIX: convert id → _id
      if (!user || !user.id) {
        return toast.error("Invalid user data from server");
      }

      const fixedUser = {
        ...user,
        _id: user.id, // ✅ IMPORTANT FIX
      };

      console.log("Fixed user:", fixedUser);

      // ✅ STORE USER
      localStorage.setItem("user", JSON.stringify(fixedUser));

      // ✅ OPTIONAL backup
      localStorage.setItem("userId", fixedUser._id);

      // ✅ UPDATE STATE
      if (setUser) {
        setUser(fixedUser);
      }

      toast.success("Login Successful");

      // ✅ REDIRECT
      setTimeout(() => {
        window.location.href = "/";
      }, 1000);

    } catch (err) {
      console.error("Login Error:", err.response?.data || err.message);

      toast.error(
        err.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p>
          Don't have account?{" "}
          <span className="auth-link" onClick={goToRegister}>
            Register
          </span>
        </p>
      </div>
    </div>
  );
}