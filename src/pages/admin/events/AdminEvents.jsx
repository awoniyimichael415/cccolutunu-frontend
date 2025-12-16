// src/pages/admin/events/AdminEvents.jsx
import React, { useEffect, useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../../services/api";
import { AuthContext } from "../../../contexts/AuthContext";

export default function AdminEvents() {
  const { user } = useContext(AuthContext);

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    category: "Service",
    capacity: "",
    bannerImage: null,
  });

  const categories = [
    "Service",
    "Special Event",
    "Youth",
    "Choir",
    "Fasting/Prayer",
    "Meeting",
    "Other",
  ];

  const fetchEvents = async () => {
    try {
      const { data } = await api.getEvents();
      setEvents(data);
    } catch (err) {
      console.error("Error loading events:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      title: "",
      description: "",
      date: "",
      time: "",
      venue: "",
      category: "Service",
      capacity: "",
      bannerImage: null,
    });
    setModalOpen(true);
  };

  const openEdit = (ev) => {
    setEditingId(ev._id);
    setForm({
      title: ev.title,
      description: ev.description,
      date: ev.date?.slice(0, 10) || "",
      time: ev.time,
      venue: ev.venue,
      category: ev.category,
      capacity: ev.capacity || "",
      bannerImage: null,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("description", form.description);
      fd.append("date", form.date);
      fd.append("time", form.time);
      fd.append("venue", form.venue);
      fd.append("category", form.category);
      fd.append("capacity", form.capacity);

      if (form.bannerImage) {
        fd.append("bannerImage", form.bannerImage);
      }

      if (editingId) {
        await api.updateEvent(editingId, fd);
      } else {
        await api.createEvent(fd);
      }

      setModalOpen(false);
      fetchEvents();
    } catch (err) {
      console.error("Saving event failed:", err);
      alert("Error saving event");
    }
  };

  const deleteEvent = async (id) => {
    if (!confirm("Delete this event?")) return;
    try {
      await api.deleteEvent(id);
      fetchEvents();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Delete failed");
    }
  };

  if (user?.role !== "admin") {
    return <div className="p-6 text-red-600">Admin access only.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-celestial-700">Events & Schedule</h1>

        <button onClick={openCreate} className="px-4 py-2 bg-celestial-500 text-white rounded-xl2 shadow-soft hover:bg-celestial-600 transition">
          + Create Event
        </button>
      </div>

      <div className="grid gap-4">
        {loading ? (
          <div className="text-gray-500">Loading...</div>
        ) : events.length === 0 ? (
          <div className="text-gray-500">No events yet.</div>
        ) : (
          events.map((ev) => (
            <motion.div key={ev._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-white rounded-xl2 shadow-soft">
              <div className="flex justify-between items-start gap-4">
                {ev.bannerImage && (
                  <img src={ev.bannerImage} className="h-20 w-28 object-cover rounded-md" alt="Banner" />
                )}

                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{ev.title}</h2>
                  <p className="text-gray-600 text-sm">{ev.description}</p>

                  <div className="text-xs text-gray-500 mt-2">{new Date(ev.date).toDateString()} — {ev.time}</div>
                  <div className="text-xs text-gray-500">{ev.venue}</div>
                  <div className="text-xs font-medium text-celestial-700">Category: {ev.category}</div>
                </div>

                <div className="flex flex-col gap-2">
                  <button onClick={() => openEdit(ev)} className="px-3 py-1 bg-celestial-100 text-celestial-700 rounded-md hover:bg-celestial-200">Edit</button>
                  <button onClick={() => deleteEvent(ev._id)} className="px-3 py-1 bg-red-100 text-red-600 rounded-md hover:bg-red-200">Delete</button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} className="bg-white w-11/12 max-w-lg p-6 rounded-xl2 shadow-xl">
              <h2 className="text-lg font-bold text-celestial-700 mb-4">{editingId ? "Edit Event" : "Create Event"}</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* form fields (same as before) */}
                <div>
                  <label className="text-sm font-medium">Title</label>
                  <input type="text" className="input input-bordered w-full mt-1" value={form.title} required onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </div>

                <div>
                  <label className="text-sm font-medium">Description</label>
                  <textarea rows={3} className="textarea textarea-bordered w-full mt-1" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}></textarea>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Date</label>
                    <input type="date" className="input input-bordered w-full mt-1" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Time</label>
                    <input type="time" className="input input-bordered w-full mt-1" required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Venue</label>
                  <input type="text" className="input input-bordered w-full mt-1" required value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} />
                </div>

                <div>
                  <label className="text-sm font-medium">Category</label>
                  <select className="select select-bordered w-full mt-1" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {categories.map((c) => (<option key={c}>{c}</option>))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium">Capacity</label>
                  <input type="number" min="0" className="input input-bordered w-full mt-1" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
                </div>

                <div>
                  <label className="text-sm font-medium">Banner Image</label>
                  <input type="file" accept="image/*" className="file-input file-input-bordered w-full mt-1" onChange={(e) => setForm({ ...form, bannerImage: e.target.files[0] })} />
                </div>

                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 bg-gray-100 rounded-md">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-celestial-500 text-white rounded-md hover:bg-celestial-600">{editingId ? "Update" : "Create"}</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
