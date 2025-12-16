// src/pages/admin/prayer/AdminPrayer.jsx

import React, { useEffect, useState } from "react";
import api from "../../../services/api";
import { motion } from "framer-motion";

export default function AdminPrayer() {
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("all"); // received | praying | resolved | all

  const [noteModal, setNoteModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [adminNote, setAdminNote] = useState("");

  // Load all prayer requests
  const loadRequests = async () => {
    try {
      const res = await api.instance.get("/prayer");
      setRequests(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load prayer requests");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const filtered = requests.filter((r) =>
    filter === "all" ? true : r.status === filter
  );

  // Update status
  const updateStatus = async (id, newStatus) => {
    try {
      await api.instance.put(`/prayer/${id}/status`, { status: newStatus });
      loadRequests();
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  // Delete request
  const removeRequest = async (id) => {
    if (!confirm("Delete this prayer request?")) return;
    try {
      await api.instance.delete(`/prayer/${id}`);
      loadRequests();
    } catch (err) {
      console.error(err);
      alert("Failed to delete request");
    }
  };

  // Open modal for admin note
  const openNote = (req) => {
    setSelected(req);
    setAdminNote(req.adminNote || "");
    setNoteModal(true);
  };

  // Save admin note
  const saveNote = async () => {
    try {
      await api.instance.put(`/prayer/${selected._id}/status`, {
        status: selected.status,
        adminNote,
      });
      setNoteModal(false);
      loadRequests();
    } catch (err) {
      console.error(err);
      alert("Failed to save note");
    }
  };

  if (loading) return <p className="text-gray-600">Loading…</p>;

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-celestial-700">Prayer Requests</h1>

        <select
          className="select select-bordered"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="received">Received</option>
          <option value="praying">Praying</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {/* List */}
      <div className="grid gap-4">
        {filtered.length === 0 ? (
          <div className="text-gray-500">No requests found.</div>
        ) : (
          filtered.map((req) => (
            <motion.div
              key={req._id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-white rounded-xl2 shadow-soft"
            >
              <div className="flex items-start justify-between gap-4">

                <div className="flex-1">
                  <div className="font-semibold text-lg">{req.title}</div>
                  <div className="text-gray-600 mt-1">{req.message}</div>

                  <div className="text-xs text-gray-500 mt-2">
                    Submitted: {new Date(req.createdAt).toLocaleString()}
                  </div>

                  <div className="text-xs text-celestial-700 font-medium mt-1">
                    Category: {req.category}
                  </div>

                  <div className="mt-2 text-sm">
                    <span className="font-semibold">User:</span>{" "}
                    {req.anonymous ? "Anonymous" : req.userId?.fullName}
                  </div>

                  {req.adminNote && (
                    <div className="text-sm mt-2 p-2 bg-gray-50 rounded-md">
                      <span className="font-semibold">Admin Note:</span>{" "}
                      {req.adminNote}
                    </div>
                  )}
                </div>

                {/* ACTIONS */}
                <div className="flex flex-col gap-2 w-32">
                  <select
                    className="select select-sm select-bordered"
                    value={req.status}
                    onChange={(e) => updateStatus(req._id, e.target.value)}
                  >
                    <option value="received">Received</option>
                    <option value="praying">Praying</option>
                    <option value="resolved">Resolved</option>
                  </select>

                  <button
                    onClick={() => openNote(req)}
                    className="px-3 py-1 text-sm bg-celestial-100 text-celestial-700 rounded-md"
                  >
                    Add Note
                  </button>

                  <button
                    onClick={() => removeRequest(req._id)}
                    className="px-3 py-1 text-sm bg-red-100 text-red-600 rounded-md"
                  >
                    Delete
                  </button>
                </div>

              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* NOTE MODAL */}
      {noteModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl2 max-w-md w-11/12 shadow-xl">

            <h2 className="text-lg font-bold text-celestial-700 mb-2">
              Add Admin Note
            </h2>

            <textarea
              className="textarea textarea-bordered w-full"
              rows={4}
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
            />

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setNoteModal(false)}
                className="px-4 py-2 bg-gray-200 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={saveNote}
                className="px-4 py-2 bg-celestial-500 text-white rounded-md"
              >
                Save
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
