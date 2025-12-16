import React, { useEffect, useState } from "react";
import api from "../../../services/api";
import { useParams, useNavigate } from "react-router-dom";

export default function AdminViewPrayer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [status, setStatus] = useState("");
  const [adminNote, setAdminNote] = useState("");

  const load = async () => {
    try {
      const res = await api.instance.get(`/prayer-requests/${id}`);
      setItem(res.data);
      setStatus(res.data.status);
      setAdminNote(res.data.adminNote || "");
    } catch (err) {
      console.error(err);
      alert("Failed to load request");
    }
  };

  const updateStatus = async () => {
    try {
      await api.instance.put(`/prayer-requests/${id}/status`, {
        status,
        adminNote
      });

      alert("Updated successfully.");
      load();
    } catch (err) {
      console.error(err);
      alert("Failed to update");
    }
  };

  const deleteIt = async () => {
    if (!confirm("Delete this prayer request?")) return;

    try {
      await api.instance.delete(`/prayer-requests/${id}`);
      alert("Deleted.");
      navigate("/admin/prayer-requests");
    } catch (err) {
      alert("Failed to delete");
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!item)
    return <div className="text-gray-500 p-6">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-soft space-y-6">
      <h1 className="text-xl font-bold text-celestial-700">Prayer Request</h1>

      <div className="space-y-1">
        <p className="text-lg font-semibold">{item.title}</p>
        <p className="text-gray-700">{item.message}</p>
        <p className="text-gray-500 text-sm">
          Category: {item.category}
        </p>
        <p className="text-gray-500 text-sm">
          From: {item.anonymous ? "Anonymous" : item.userId?.fullName}
        </p>
      </div>

      {/* ADMIN CONTROLS */}
      <div className="space-y-3 border-t pt-4">
        <h2 className="font-semibold">Admin Actions</h2>

        <select
          className="select select-bordered w-full"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="received">Received</option>
          <option value="praying">Praying</option>
          <option value="resolved">Resolved</option>
        </select>

        <textarea
          className="textarea textarea-bordered w-full"
          placeholder="Admin notes"
          rows={3}
          value={adminNote}
          onChange={(e) => setAdminNote(e.target.value)}
        />

        <button className="btn btn-primary w-full" onClick={updateStatus}>
          Update Status
        </button>

        <button className="btn btn-error w-full" onClick={deleteIt}>
          Delete Request
        </button>
      </div>
    </div>
  );
}
