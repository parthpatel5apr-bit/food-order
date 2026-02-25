import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./register.css";

const Register = ({ goToLogin }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );

      toast.success("Registration Successful 🎉");

      // Clear form
      setForm({ name: "", email: "", password: "" });

      // Redirect to Login after 1.5 sec
      setTimeout(() => {
        goToLogin();
      }, 1500);

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Server not responding"
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Create Account 🚀</h2>
        <p>Join Foodies today</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={form.password}
            onChange={handleChange}
          />

          <button type="submit">Register</button>
        </form>

        <span>
          Already have an account?{" "}
          <button type="button" className="link-btn" onClick={goToLogin}>
            Login
          </button>
        </span>
      </div>
    </div>
  );
};

export default Register;