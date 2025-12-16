import React, { useState } from "react";
import axios from "../../../utils/axiosInstance";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submitLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("/auth/login", form);

      if (res.data?.user?.role !== "admin") {
        alert("Only administrators can log in here.");
        return;
      }

      localStorage.setItem("ccc_token", res.data.token);
      localStorage.setItem("ccc_user", JSON.stringify(res.data.user));

      navigate("/admin");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto p-6 mt-20 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4 text-center">Admin Login</h1>

      <form onSubmit={submitLogin} className="space-y-4">
        <input
          type="email"
          className="input"
          placeholder="Admin Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          className="input"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button
          disabled={loading}
          className="w-full bg-celestial-600 text-white py-3 rounded font-semibold"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
