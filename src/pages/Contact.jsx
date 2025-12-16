// src/pages/Contact.jsx
import React, { useState } from "react";
import axios from "../utils/axiosInstance";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      // Primary
      try {
        await axios.post("/contact", form);
      } catch {
        // Fallback to prayer request route
        await axios.post("/prayer-request", form);
      }

      setSent(true);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });

    } catch (err) {
      alert("Message failed to send.");
    }

    setSending(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-10">

      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-celestial-700">Contact Us</h1>
        <p className="text-gray-600">We would love to hear from you.</p>
      </div>

      <motion.form
        onSubmit={sendMessage}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl2 shadow-soft p-6 space-y-4"
      >
        {sent && (
          <div className="p-3 bg-green-100 text-green-700 rounded-md">
            Your message has been sent successfully!
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-4">
          <input
            required
            className="input"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="input"
            placeholder="Email (optional)"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <input
          className="input"
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <input
          className="input"
          required
          placeholder="Subject"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
        />

        <textarea
          required
          rows="4"
          className="input"
          placeholder="Write your message here..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        <button
          disabled={sending}
          className="w-full py-3 bg-celestial-500 text-white rounded-md"
        >
          {sending ? "Sending..." : "Send Message"}
        </button>
      </motion.form>
    </div>
  );
}
