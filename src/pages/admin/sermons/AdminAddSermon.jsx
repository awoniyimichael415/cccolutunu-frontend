import React, { useState } from "react";
import axios from "../../../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function AdminAddSermon() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    preacher: "",
    date: "",
    description: "",
    audioUrl: "",
    videoUrl: "",
  });

  const [uploading, setUploading] = useState(false);

  const uploadToCloudinary = async (file) => {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "ccc_olutunu_uploads");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dwrlwg1hf/auto/upload",
      {
        method: "POST",
        body: data,
      }
    );

    const json = await res.json();
    return json.secure_url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/sermons", form);
      alert("Sermon added!");
      navigate("/admin/sermons");
    } catch (err) {
      console.error(err);
      alert("Failed to save sermon");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto p-6 bg-white rounded-xl2 shadow-soft space-y-6"
    >
      <h2 className="text-xl font-bold text-celestial-700">Add New Sermon</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <input
          className="input input-bordered w-full"
          placeholder="Sermon Title"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          className="input input-bordered w-full"
          placeholder="Preacher"
          required
          value={form.preacher}
          onChange={(e) => setForm({ ...form, preacher: e.target.value })}
        />

        <input
          type="date"
          className="input input-bordered w-full"
          required
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <textarea
          className="textarea textarea-bordered w-full"
          rows={4}
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        {/* Upload Audio */}
        <div>
          <label className="block text-sm text-gray-600">Upload Audio</label>
          <input
            type="file"
            accept="audio/*"
            onChange={async (e) => {
              setUploading(true);
              const file = e.target.files[0];
              const url = await uploadToCloudinary(file);
              setForm({ ...form, audioUrl: url });
              setUploading(false);
            }}
          />
        </div>

        {/* Upload Video */}
        <div>
          <label className="block text-sm text-gray-600">Upload Video</label>
          <input
            type="file"
            accept="video/*"
            onChange={async (e) => {
              setUploading(true);
              const file = e.target.files[0];
              const url = await uploadToCloudinary(file);
              setForm({ ...form, videoUrl: url });
              setUploading(false);
            }}
          />
        </div>

        {uploading && <p className="text-gray-500">Uploading file...</p>}

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={uploading}
        >
          Save Sermon
        </button>
      </form>
    </motion.div>
  );
}
