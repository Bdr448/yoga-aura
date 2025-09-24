import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage(""); // clear message on typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );
      localStorage.setItem("token", res.data.token);
      setMessage("✅ Login successful!");
      setTimeout(() => navigate("/"), 1000); // redirect after success
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200 px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md bg-white/30 backdrop-blur-xl border border-white/40 shadow-2xl rounded-2xl p-8"
      >
        <h2 className="text-3xl font-display font-bold text-green-800 mb-6 text-center">
          Welcome Back 🌿
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div className="relative">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Email"
              className="w-full px-4 pt-6 pb-2 border border-white/40 rounded-md bg-white/50 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-transparent peer"
            />
            <label className="absolute left-4 top-2 text-sm text-green-800 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500">
              Email
            </label>
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Password"
              className="w-full px-4 pt-6 pb-2 border border-white/40 rounded-md bg-white/50 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500 placeholder-transparent peer"
            />
            <label className="absolute left-4 top-2 text-sm text-green-800 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500">
              Password
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition duration-300 shadow-md"
          >
            Login
          </button>
        </form>

        {/* Message */}
        {message && (
          <p
            className={`text-center text-sm mt-4 font-medium ${
              message.includes("successful") ? "text-green-800" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        {/* Redirect option */}
        <p className="text-sm text-center text-green-900 mt-6">
          Don’t have an account?{" "}
          <a
            href="/register"
            className="text-green-700 font-semibold underline hover:text-green-900"
          >
            Register here
          </a>
        </p>
      </motion.div>
    </div>
  );
}
