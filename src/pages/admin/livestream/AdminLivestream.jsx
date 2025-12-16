import React, { useEffect, useState } from "react";
import api from "../../../services/api";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminLivestream() {
  const [loading, setLoading] = useState(true);
  const [lives, setLives] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    streamUrl: "",
    status: "scheduled",
    startAt: "",
    endAt: "",
    pinned: false,
  });

  // LOAD LIVESTREAMS
  const loadLives = async () => {
    try {
      const res = await api.instance.get("/livestream");
      setLives(res.data);
    } catch (err) {
      console.error("Load error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadLives();
  }, []);

  // OPEN CREATE MODAL
  const openCreate = () => {
    setEditingId(null);
    setForm({
      title: "",
      description: "",
      streamUrl: "",
      status: "scheduled",
      startAt: "",
      endAt: "",
      pinned: false,
    });
    setModalOpen(true);
  };

  // OPEN EDIT MODAL
  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      description: item.description,
      streamUrl: item.streamUrl,
      status: item.status,
      startAt: item.startAt ? item.startAt.slice(0, 16) : "",
      endAt: item.endAt ? item.endAt.slice(0, 16) : "",
      pinned: item.pinned || false,
    });
    setModalOpen(true);
  };

  // SUBMIT CREATE OR UPDATE
  const saveLive = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.instance.put(`/livestream/${editingId}`, form);
      } else {
        await api.instance.post("/livestream", form);
      }
      setModalOpen(false);
      loadLives();
      alert("Saved successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to save livestream");
    }
  };

  // DELETE LIVE
  const deleteLive = async (id) => {
    if (!window.confirm("Delete this livestream?")) return;
    try {
      await api.instance.delete(`/livestream/${id}`);
      loadLives();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  if (loading) return <div className="text-gray-500">Loading livestreams...</div>;

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-celestial-700">Livestream Manager</h1>

        <button
          onClick={openCreate}
          className="px-4 py-2 bg-celestial-500 text-white rounded-xl2 shadow-soft hover:bg-celestial-600"
        >
          + New Livestream
        </button>
      </div>

      {/* LIVELIST */}
      <div className="grid gap-4">
        {lives.length === 0 ? (
          <div className="text-gray-500">No livestream records yet.</div>
        ) : (
          lives.map((item) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-white rounded-xl2 shadow-soft"
            >
              <div className="flex justify-between">
                <div>
                  <h2 className="font-semibold text-lg">{item.title}</h2>
                  <p className="text-gray-600 text-sm">{item.description}</p>

                  <div className="text-xs text-gray-500 mt-2">
                    Status: <b>{item.status}</b>
                  </div>

                  {item.startAt && (
                    <div className="text-xs text-gray-500">
                      Start: {new Date(item.startAt).toLocaleString()}
                    </div>
                  )}

                  <div className="text-xs text-celestial-700 font-medium">
                    {item.pinned ? "📌 Pinned" : ""}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    className="px-3 py-1 bg-celestial-100 text-celestial-700 rounded-md"
                    onClick={() => openEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="px-3 py-1 bg-red-100 text-red-600 rounded-md"
                    onClick={() => deleteLive(item._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              className="bg-white w-11/12 max-w-lg p-6 rounded-xl2 shadow-xl"
            >
              <h2 className="text-lg font-bold text-celestial-700 mb-4">
                {editingId ? "Edit Livestream" : "Create Livestream"}
              </h2>

              <form onSubmit={saveLive} className="space-y-4">

                <input
                  className="input input-bordered w-full"
                  placeholder="Title"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />

                <textarea
                  className="textarea textarea-bordered w-full"
                  rows={3}
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />

                <input
                  className="input input-bordered w-full"
                  placeholder="Livestream URL (YouTube, Facebook, HLS…)"
                  required
                  value={form.streamUrl}
                  onChange={(e) =>
                    setForm({ ...form, streamUrl: e.target.value })
                  }
                />

                <select
                  className="select select-bordered w-full"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="offline">Offline</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="live">Live</option>
                </select>

                <div>
                  <label className="text-sm">Start Time</label>
                  <input
                    type="datetime-local"
                    className="input input-bordered w-full"
                    value={form.startAt}
                    onChange={(e) =>
                      setForm({ ...form, startAt: e.target.value })
                    }
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.pinned}
                    onChange={(e) =>
                      setForm({ ...form, pinned: e.target.checked })
                    }
                  />
                  <label className="text-sm">Pin livestream to top?</label>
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
