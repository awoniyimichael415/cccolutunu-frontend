// src/pages/admin/gallery/AdminGallery.jsx

import React, { useEffect, useState } from "react";
import api from "../../../services/api";   // <== IMPORTANT
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function AdminGallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      // backend = /api/gallery, frontend = /gallery
      const res = await api.instance.get("/gallery");
      setPhotos(res.data);
    } catch (err) {
      console.error(err);
      setPhotos([]);
    }
    setLoading(false);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this photo?")) return;
    try {
      await api.instance.delete(`/gallery/${id}`);
      load();
    } catch (err) {
      console.error(err);
      alert("Failed to delete.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-celestial-700">Photo Gallery</h2>
        <Link
          to="/admin/gallery/add"
          className="px-4 py-2 bg-celestial-500 text-white rounded-xl2 shadow-soft"
        >
          + Add Photo
        </Link>
      </div>

      {loading ? (
        <div className="text-gray-500">Loading photos...</div>
      ) : photos.length === 0 ? (
        <div className="text-gray-500">No photos yet.</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((p) => (
            <motion.div
              key={p._id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-xl2 shadow-soft overflow-hidden relative"
            >
              <img
                src={p.url}
                className="w-full h-32 object-cover"
                alt={p.title}
              />

              <div className="p-2 text-sm">
                <div className="font-semibold">{p.title}</div>
                <div className="text-gray-500">{p.category}</div>

                <div className="flex gap-2 mt-2">
                  <Link
                    to={`/admin/gallery/edit/${p._id}`}
                    className="px-2 py-1 bg-celestial-100 text-celestial-700 text-xs rounded-md"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => remove(p._id)}
                    className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-md"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
