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
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    category: "Service",
    capacity: "",
    bannerImage: "" // Cloudinary URL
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

  const uploadToCloudinary = async (file) => {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "ccc_olutunu_uploads");

    setUploading(true);

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dui6ca5j3/image/upload",
      { method: "POST", body: data }
    );

    const json = await res.json();
    setUploading(false);

    return json.secure_url;
  };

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
      bannerImage: ""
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
      bannerImage: ev.bannerImage || ""
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.updateEvent(editingId, form);
      } else {
        await api.createEvent(form);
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
        <button onClick={openCreate} className="px-4 py-2 bg-celestial-500 text-white rounded-xl2">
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
            <motion.div key={ev._id} className="p-4 bg-white rounded-xl2 shadow-soft">
              <div className="flex gap-4">
                {ev.bannerImage && (
                  <img src={ev.bannerImage} className="h-20 w-28 object-cover rounded-md" />
                )}
                <div className="flex-1">
                  <h2 className="font-semibold">{ev.title}</h2>
                  <p className="text-sm text-gray-600">{ev.description}</p>
                  <div className="text-xs text-gray-500">
                    {new Date(ev.date).toDateString()} • {ev.time}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button onClick={() => openEdit(ev)} className="px-3 py-1 bg-celestial-100">Edit</button>
                  <button onClick={() => deleteEvent(ev._id)} className="px-3 py-1 bg-red-100">Delete</button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <motion.div className="bg-white p-6 w-full max-w-lg rounded-xl2">
              <form onSubmit={handleSubmit} className="space-y-4">
                <input className="input w-full" placeholder="Title"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                />

                <textarea className="textarea w-full" placeholder="Description"
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                />

                <input type="date" className="input w-full"
                  value={form.date}
                  onChange={e => setForm({ ...form, date: e.target.value })}
                />

                <input type="time" className="input w-full"
                  value={form.time}
                  onChange={e => setForm({ ...form, time: e.target.value })}
                />

                <input className="input w-full" placeholder="Venue"
                  value={form.venue}
                  onChange={e => setForm({ ...form, venue: e.target.value })}
                />

                <input type="file" accept="image/*"
                  onChange={async e => {
                    const url = await uploadToCloudinary(e.target.files[0]);
                    setForm({ ...form, bannerImage: url });
                  }}
                />

                {uploading && <div className="text-sm text-gray-500">Uploading image...</div>}

                {form.bannerImage && (
                  <img src={form.bannerImage} className="h-32 object-cover rounded-md" />
                )}

                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setModalOpen(false)}>Cancel</button>
                  <button type="submit" className="bg-celestial-500 text-white px-4 py-2 rounded-md">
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
