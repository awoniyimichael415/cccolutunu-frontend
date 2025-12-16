// src/pages/prayer/SubmitPrayer.jsx

import React, { useState } from "react";
import api from "../../services/api";
import { motion } from "framer-motion";

export default function SubmitPrayer() {
  const [form, setForm] = useState({
    title: "",
    message: "",
    anonymous: false,
    category: "Other",
  });

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Upload file to Cloudinary (if selected)
  const uploadFile = async () => {
    if (!file) return null;

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "unsigned_preset");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dui6ca5j3/upload",
      {
        method: "POST",
        body: data,
      }
    );

    const json = await res.json();
    return json.secure_url;
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let attachmentUrl = null;
      if (file) {
        attachmentUrl = await uploadFile();
      }

      await api.instance.post("/prayer", {
        ...form,
        attachment: attachmentUrl,
      });

      alert("Prayer request submitted!");
      setForm({
        title: "",
        message: "",
        anonymous: false,
        category: "Other",
      });
      setFile(null);
    } catch (err) {
      console.error(err);
      alert("Failed to submit request.");
    }

    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-xl mx-auto p-6 bg-white shadow-soft rounded-xl2"
    >
      <h1 className="text-2xl font-bold text-celestial-700 mb-4">
        Submit Prayer Request
      </h1>

      <form onSubmit={submit} className="space-y-4">

        {/* Title */}
        <input
          type="text"
          className="input input-bordered w-full"
          placeholder="Prayer Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />

        {/* Message */}
        <textarea
          className="textarea textarea-bordered w-full"
          placeholder="Your prayer request…"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
        />

        {/* Category */}
        <select
          className="select select-bordered w-full"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option>Healing</option>
          <option>Deliverance</option>
          <option>Family</option>
          <option>Financial</option>
          <option>Protection</option>
          <option>Thanksgiving</option>
          <option>Other</option>
        </select>

        {/* Anonymous Option */}
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={form.anonymous}
            onChange={(e) =>
              setForm({ ...form, anonymous: e.target.checked })
            }
          />
          Submit as Anonymous?
        </label>

        {/* File Upload */}
        <div>
          <label className="font-medium text-gray-600">Attach image/file (optional)</label>
          <input
            type="file"
            className="file-input file-input-bordered w-full mt-1"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={loading}
        >
          {loading ? "Submitting…" : "Submit Request"}
        </button>

      </form>
    </motion.div>
  );
}
