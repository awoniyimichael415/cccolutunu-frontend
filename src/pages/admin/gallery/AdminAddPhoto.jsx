// src/pages/admin/gallery/AdminAddPhoto.jsx

import React, { useState } from "react";
import api from "../../../services/api";
import { useNavigate } from "react-router-dom";

export default function AdminAddPhoto() {
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
  });

  const [file, setFile] = useState(null);

  // CLOUDINARY (use your real cloud name)
  const uploadToCloudinary = async (file) => {
    setUploading(true);

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "ccc_olutunu_uploads");

    // IMPORTANT: correct cloud name here 👇
    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dui6ca5j3/image/upload",
      { method: "POST", body: data }
    );

    const json = await res.json();
    setUploading(false);
    return json.secure_url;
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      let imageUrl = "";

      if (file) {
        imageUrl = await uploadToCloudinary(file);
      }

      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("category", form.category);
      fd.append("description", form.description);
      fd.append("image", imageUrl); // backend expects "image"

      await api.instance.post("/gallery/upload", fd);

      alert("Photo added!");
      navigate("/admin/gallery");

    } catch (err) {
      console.error(err);
      alert("Failed to save photo");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl2 shadow-soft space-y-6">
      <h2 className="text-xl font-bold text-celestial-700">Add Photo</h2>

      <form onSubmit={submit} className="space-y-4">

        <input
          className="input input-bordered w-full"
          placeholder="Title"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          className="input input-bordered w-full"
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <textarea
          className="textarea textarea-bordered w-full"
          placeholder="Description"
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <div>
          <label className="block text-gray-600">Upload Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        {uploading && <p className="text-gray-500">Uploading…</p>}

        <button type="submit" className="btn btn-primary w-full">
          Save Photo
        </button>
      </form>
    </div>
  );
}
