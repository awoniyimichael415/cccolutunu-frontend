// src/pages/Give.jsx
import React, { useState } from "react";
import axios from "../utils/axiosInstance";
import { motion } from "framer-motion";

export default function Give() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    amount: "",
    category: "Offering",
    message: "",
    gateway: "paystack",
  });

  const [submitting, setSubmitting] = useState(false);

  const categories = [
    "Offering",
    "Tithe",
    "Thanksgiving",
    "Harvest",
    "Building Project",
    "Seed Faith",
    "Welfare",
    "Choir Support",
    "Youth Ministry",
    "General Donation",
  ];

  const submitDonation = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await axios.post("/donations/init", form);

      console.log("Gateway response:", res.data);

      // 🔥 Correct redirect logic
      if (form.gateway === "paystack" && res.data.authorization_url) {
        window.location.href = res.data.authorization_url;
      }
      else if (form.gateway === "flutterwave" && res.data.link) {
        window.location.href = res.data.link;
      }
      else {
        alert("Payment gateway did not return a redirect link.");
      }

    } catch (err) {
      console.error("PAYMENT INIT ERROR:", err.response?.data || err);
      alert("Payment initialization failed. Check console for details.");
    }

    setSubmitting(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-10">
      {/* HEADER */}
      <div className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-extrabold text-celestial-700"
        >
          Online Giving
        </motion.h1>

        <p className="text-gray-600 mt-1">
          “Give, and it shall be given unto you…” — Luke 6:38
        </p>
      </div>

      {/* FORM */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-xl2 shadow-soft"
      >
        <h2 className="text-xl font-semibold text-celestial-700 mb-4">
          Give Online
        </h2>

        <form onSubmit={submitDonation} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="input"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              type="email"
              placeholder="Email (optional)"
              className="input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <input
            type="text"
            placeholder="Phone Number"
            className="input"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <input
            type="number"
            placeholder="Amount (₦)"
            className="input"
            required
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <select
            className="input"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* PAYMENT GATEWAY */}
          <select
            className="input"
            value={form.gateway}
            onChange={(e) => setForm({ ...form, gateway: e.target.value })}
          >
            <option value="paystack">Paystack</option>
            <option value="flutterwave">Flutterwave</option>
          </select>

          <textarea
            rows="3"
            placeholder="Message / Prayer request (optional)"
            className="input"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-celestial-500 text-white rounded-md font-bold"
          >
            {submitting ? "Processing..." : "Proceed to Payment"}
          </button>
        </form>
      </motion.div>

      {/* BANK TRANSFER INFO */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-celestial-100 p-4 rounded-xl2 border-l-4 border-celestial-500"
      >
        <div className="font-semibold text-celestial-700">
          Bank Transfer Option
        </div>
        <div className="text-gray-700 text-sm mt-1">
          CCC Olutunu Cathedral
          <br />
          Zenith Bank — 1234567890
        </div>
      </motion.div>
    </div>
  );
}
