// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import config from "../../../config";
import { motion } from "framer-motion";
import { useContext } from "react";
import { AuthContext } from "../../../Context/AuthContext"; // adjust path

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${config.apiBaseUrl}/auth/login`,
        formData,
        { withCredentials: true } // 👈 important for cookies
      );

      setUser(res.data.user);

      // ✅ Save only non-sensitive info
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("userType", res.data.user.role);

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Brand Side */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-[#06B6D4] via-[#3B82F6] to-[#06B6D4] text-white flex-col justify-center items-center p-10 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-cyan-400/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse" />

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold mb-4 drop-shadow-lg z-10"
        >
          Online Classes
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg opacity-90 max-w-md text-center z-10"
        >
          Unlock your potential with expert-led online learning. 🚀 Sign in to
          continue your journey.
        </motion.p>
      </div>

      {/* Login Form Side */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-100 p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md"
        >
          <h2 className="text-3xl font-bold mb-6 text-center text-[#111827]">
            Welcome Back 👋
          </h2>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-3 mb-4 rounded-lg focus:ring-2 focus:ring-[#3B82F6] outline-none"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border p-3 mb-6 rounded-lg focus:ring-2 focus:ring-[#3B82F6] outline-none"
            required
          />

          {/* Animated gradient button */}
          <button
            type="submit"
            className="relative w-full py-3 font-semibold text-white rounded-lg bg-gradient-to-r from-[#06B6D4] to-[#3B82F6] transition cursor-pointer"
          >
            Login
          </button>

          <p className="text-sm text-center mt-6 text-gray-600">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-[#3B82F6] hover:underline font-medium"
            >
              Register here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
