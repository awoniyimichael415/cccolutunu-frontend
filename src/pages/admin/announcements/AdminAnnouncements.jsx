// src/pages/admin/announcements/AdminAnnouncements.jsx
import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: "", message: "" });
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Fetch all announcements
  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get("/announcements");
      setAnnouncements(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error loading announcements", err);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  // Submit create or update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update
        await axios.put(`/announcements/${editingId}`, form);
      } else {
        // Create
        await axios.post("/announcements", form);
      }
      setForm({ title: "", message: "" });
      setEditingId(null);
      setModalOpen(false);
      fetchAnnouncements();
    } catch (err) {
      console.error("Saving announcement failed:", err);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;
    try {
      await axios.delete(`/announcements/${id}`);
      fetchAnnouncements();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // Open modal for editing
  const openEditModal = (item) => {
    setEditingId(item._id);
    setForm({ title: item.title, message: item.message });
    setModalOpen(true);
  };

  // Open modal for creating new
  const openCreateModal = () => {
    setEditingId(null);
    setForm({ title: "", message: "" });
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-celestial-700">
          Announcements Management
        </h1>

        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-celestial-500 text-white rounded-xl2 shadow-soft hover:bg-celestial-600 transition"
        >
          + Add Announcement
        </button>
      </div>

      {/* Announcements list */}
      <div className="grid gap-4">
        {loading ? (
          <div className="text-center text-gray-500">Loading...</div>
        ) : announcements.length === 0 ? (
          <div className="text-center text-gray-500">No announcements yet.</div>
        ) : (
          announcements.map((item) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-white rounded-xl2 shadow-soft"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-medium">{item.title}</h2>
                  <p className="text-gray-600 mt-1">{item.message}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => openEditModal(item)}
                    className="px-3 py-1 bg-celestial-100 text-celestial-700 rounded-md hover:bg-celestial-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="px-3 py-1 bg-red-100 text-red-600 rounded-md hover:bg-red-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white w-11/12 max-w-md p-6 rounded-xl2 shadow-lg"
            >
              <h2 className="text-lg font-bold text-celestial-700 mb-4">
                {editingId ? "Edit Announcement" : "Add Announcement"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Title</label>
                  <input
                    required
                    type="text"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    className="input input-bordered w-full mt-1"
                    placeholder="Announcement title"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="textarea textarea-bordered w-full mt-1"
                    placeholder="Write announcement content here..."
                  ></textarea>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 bg-gray-100 rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-celestial-500 text-white rounded-md hover:bg-celestial-600"
                  >
                    {editingId ? "Update" : "Create"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
