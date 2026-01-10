import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { motion, AnimatePresence } from "framer-motion";

/* SAME GROUP LIST AS ADMIN GROUPS */
const GROUPS = [
  "member",
  "youth",
  "choir",
  "usher",
  "prayer",
  "side_men",
  "side_women",
  "good_women",
  "teacher",
  "media",
  "protocol",
  "leader",
  "shepherd"
];

export default function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    message: "",
    image: "",
    targetGroups: []
  });

  /* =======================
     FETCH ANNOUNCEMENTS
  ======================= */
  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get("/announcements");
      setAnnouncements(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load announcements", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  /* =======================
     CLOUDINARY UPLOAD
  ======================= */
  const uploadToCloudinary = async (file) => {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "ccc_olutunu_uploads");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dui6ca5j3/image/upload",
      { method: "POST", body: data }
    );

    const json = await res.json();
    return json.secure_url;
  };

  /* =======================
     CREATE / UPDATE
  ======================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`/announcements/${editingId}`, form);
      } else {
        await axios.post("/announcements", form);
      }

      setForm({
        title: "",
        message: "",
        image: "",
        targetGroups: []
      });

      setEditingId(null);
      setModalOpen(false);
      fetchAnnouncements();
    } catch (err) {
      console.error("Save failed:", err);
      alert("Failed to save announcement");
    }
  };

  /* =======================
     DELETE
  ======================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;
    try {
      await axios.delete(`/announcements/${id}`);
      fetchAnnouncements();
    } catch (err) {
      alert("Delete failed");
    }
  };

  /* =======================
     OPEN MODALS
  ======================= */
  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      title: "",
      message: "",
      image: "",
      targetGroups: []
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      message: item.message,
      image: item.image || "",
      targetGroups: item.targetGroups || []
    });
    setModalOpen(true);
  };

  /* =======================
     GROUP TOGGLE
  ======================= */
  const toggleGroup = (group) => {
    setForm((prev) => ({
      ...prev,
      targetGroups: prev.targetGroups.includes(group)
        ? prev.targetGroups.filter((g) => g !== group)
        : [...prev.targetGroups, group]
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-celestial-700">
          Announcements Management
        </h1>

        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-celestial-500 text-white rounded-xl2 shadow-soft"
        >
          + Add Announcement
        </button>
      </div>

      {/* LIST */}
      {loading ? (
        <div className="text-gray-500">Loading...</div>
      ) : announcements.length === 0 ? (
        <div className="text-gray-500">No announcements yet.</div>
      ) : (
        <div className="grid gap-4">
          {announcements.map((item) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-4 rounded-xl2 shadow-soft"
            >
              <div className="flex gap-4">
                {item.image && (
                  <img
                    src={item.image}
                    alt=""
                    className="w-24 h-20 object-cover rounded-md"
                  />
                )}

                <div className="flex-1">
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="text-sm text-gray-600">{item.message}</p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {(item.targetGroups || []).map((g) => (
                      <span
                        key={g}
                        className="text-xs bg-celestial-100 text-celestial-700 px-2 py-1 rounded"
                      >
                        {g.replace("_", " ")}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => openEditModal(item)}
                    className="px-3 py-1 bg-celestial-100 rounded-md"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="px-3 py-1 bg-red-100 text-red-600 rounded-md"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white w-full max-w-lg p-6 rounded-xl2"
            >
              <h2 className="font-bold text-lg mb-4">
                {editingId ? "Edit Announcement" : "Create Announcement"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  required
                  className="input input-bordered w-full"
                  placeholder="Title"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />

                <textarea
                  required
                  rows={4}
                  className="textarea textarea-bordered w-full"
                  placeholder="Message"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                />

                {/* IMAGE */}
                <div>
                  <label className="text-sm font-medium">Banner Image</label>
                  {form.image && (
                    <img
                      src={form.image}
                      className="h-24 mt-2 rounded-md object-cover"
                      alt=""
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="mt-2"
                    onChange={async (e) => {
                      const url = await uploadToCloudinary(e.target.files[0]);
                      setForm({ ...form, image: url });
                    }}
                  />
                </div>

                {/* GROUPS */}
                <div>
                  <label className="font-medium text-sm">Target Groups</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {GROUPS.map((g) => (
                      <button
                        type="button"
                        key={g}
                        onClick={() => toggleGroup(g)}
                        className={`px-3 py-1 rounded-md text-sm ${
                          form.targetGroups.includes(g)
                            ? "bg-celestial-500 text-white"
                            : "bg-gray-100"
                        }`}
                      >
                        {g.replace("_", " ")}
                      </button>
                    ))}
                  </div>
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
                    className="px-4 py-2 bg-celestial-500 text-white rounded-md"
                  >
                    Save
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
