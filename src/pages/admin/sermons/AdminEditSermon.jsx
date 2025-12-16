import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";

export default function AdminEditSermon() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [uploading, setUploading] = useState(false);

  const uploadToCloudinary = async (file) => {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "ccc_olutunu_uploads");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dwrlwg1hf/auto/upload",
      { method: "POST", body: data }
    );

    const json = await res.json();
    return json.secure_url;
  };

  const load = async () => {
    try {
      const res = await axios.get(`/sermons/${id}`);
      setForm(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load sermon");
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/sermons/${id}`, form);
      alert("Updated successfully!");
      navigate("/admin/sermons");
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!form) return <div className="text-gray-500">Loading...</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto p-6 bg-white rounded-xl2 shadow-soft space-y-6"
    >
      <h2 className="text-xl font-bold text-celestial-700">Edit Sermon</h2>

      <form onSubmit={submit} className="space-y-4">
        
        <input
          className="input input-bordered w-full"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          className="input input-bordered w-full"
          value={form.preacher}
          onChange={(e) => setForm({ ...form, preacher: e.target.value })}
        />

        <input
          type="date"
          className="input input-bordered w-full"
          value={form.date?.substring(0, 10)}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <textarea
          className="textarea textarea-bordered w-full"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <div>
          <label className="block text-sm text-gray-600">Replace Audio</label>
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

        <div>
          <label className="block text-sm text-gray-600">Replace Video</label>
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

        <button type="submit" disabled={uploading} className="btn btn-primary w-full">
          Save Changes
        </button>
      </form>
    </motion.div>
  );
}
