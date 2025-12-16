// src/pages/admin/gallery/AdminEditPhoto.jsx

import React, { useEffect, useState } from "react";
import api from "../../../services/api";
import { useNavigate, useParams } from "react-router-dom";

export default function AdminEditPhoto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // CLOUDINARY upload
  const uploadToCloudinary = async (file) => {
    setUploading(true);

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "ccc_olutunu_uploads");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dui6ca5j3/image/upload",
      { method: "POST", body: data }
    );

    const json = await res.json();
    setUploading(false);

    return json.secure_url;
  };

  const load = async () => {
    try {
      const res = await api.instance.get(`/gallery/${id}`);
      setForm(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load photo");
    }
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      let imageUrl = form.url; // keep current image if not replaced

      if (file) {
        const uploaded = await uploadToCloudinary(file);
        imageUrl = uploaded;
      }

      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("category", form.category);
      fd.append("description", form.description);
      fd.append("image", imageUrl); // IMPORTANT

      await api.instance.put(`/gallery/${id}`, fd);

      alert("Updated!");
      navigate("/admin/gallery");

    } catch (err) {
      console.error(err);
      alert("Failed to update");
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!form) return <div className="text-gray-500">Loading…</div>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl2 shadow-soft space-y-6">
      <h2 className="text-xl font-bold text-celestial-700">Edit Photo</h2>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="input input-bordered w-full"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          className="input input-bordered w-full"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <textarea
          className="textarea textarea-bordered w-full"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <div>
          <label className="block text-gray-600">Replace Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        {uploading && <p className="text-gray-500">Uploading…</p>}

        <button type="submit" className="btn btn-primary w-full">
          Save Changes
        </button>
      </form>
    </div>
  );
}
