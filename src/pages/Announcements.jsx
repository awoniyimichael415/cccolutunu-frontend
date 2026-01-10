// src/pages/Announcements.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";

export default function Announcements() {
  const { user } = useAuth();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // modals
  const [activeAnnouncement, setActiveAnnouncement] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await axios.get("/announcements");
        const data = Array.isArray(res.data) ? res.data : [];
        const sorted = data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setItems(sorted);
      } catch (err) {
        console.error("Load announcements failed", err);
        setItems([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // 🔹 FILTER BY USER GROUPS
  const userGroups = user?.groups || [];

  const visible = items.filter((a) => {
    if (!a.groups || a.groups.length === 0) return true;
    return a.groups.some((g) => userGroups.includes(g));
  });

  // 🔹 SEARCH
  const filtered = visible.filter((a) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      a.title.toLowerCase().includes(q) ||
      a.message.toLowerCase().includes(q)
    );
  });

  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-celestial-700">
          Announcements
        </h1>

        <input
          className="input input-bordered"
          placeholder="Search announcements..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {/* LIST */}
      {loading ? (
        <div className="text-gray-500">Loading announcements...</div>
      ) : paged.length === 0 ? (
        <div className="text-gray-500">No announcements available.</div>
      ) : (
        <div className="space-y-3">
          {paged.map((a) => (
            <motion.div
              key={a._id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-4 rounded-xl2 shadow-soft cursor-pointer"
              onClick={() => setActiveAnnouncement(a)}
            >
              {/* IMAGE */}
              {a.image && (
                <img
                  src={a.image}
                  alt={a.title}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreviewImage(a.image);
                  }}
                  className="w-full h-40 object-cover rounded-md mb-3 hover:opacity-90"
                />
              )}

              <div className="flex justify-between items-start gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-celestial-700">
                    {a.title}
                  </h2>

                  <div className="text-xs text-gray-500 mt-1">
                    {new Date(a.createdAt).toLocaleString()}
                  </div>

                  {/* GROUP TAGS */}
                  <div className="flex flex-wrap gap-1 mt-2">
                    {a.groups?.map((g) => (
                      <span
                        key={g}
                        className="px-2 py-0.5 text-xs bg-celestial-100 text-celestial-700 rounded-full"
                      >
                        {g.replace("_", " ")}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-gray-700 mt-2 line-clamp-2">
                    {a.message}
                  </p>
                </div>

                <span className="text-celestial-500 text-sm">
                  Read →
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* PAGINATION */}
      <div className="flex justify-between items-center pt-3">
        <span className="text-sm text-gray-500">
          Page {page} of {totalPages}
        </span>

        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 border rounded-md"
          >
            Prev
          </button>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 border rounded-md"
          >
            Next
          </button>
        </div>
      </div>

      {/* 🔹 DETAILS MODAL */}
      <AnimatePresence>
        {activeAnnouncement && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveAnnouncement(null)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white max-w-lg w-full p-6 rounded-xl2 shadow-xl relative"
            >
              <button
                onClick={() => setActiveAnnouncement(null)}
                className="absolute top-3 right-3 text-gray-500 text-xl"
              >
                ✕
              </button>

              {activeAnnouncement.image && (
                <img
                  src={activeAnnouncement.image}
                  onClick={() => setPreviewImage(activeAnnouncement.image)}
                  className="w-full h-48 object-cover rounded-md mb-4 cursor-pointer"
                />
              )}

              <h2 className="text-xl font-bold text-celestial-700">
                {activeAnnouncement.title}
              </h2>

              <div className="text-xs text-gray-500 mt-1">
                {new Date(activeAnnouncement.createdAt).toLocaleString()}
              </div>

              <p className="text-gray-700 mt-4 whitespace-pre-line">
                {activeAnnouncement.message}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🔹 IMAGE PREVIEW */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
          >
            <motion.img
              src={previewImage}
              className="max-w-full max-h-full object-contain rounded-lg"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
