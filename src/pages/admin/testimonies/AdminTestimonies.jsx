// src/pages/admin/testimonies/AdminTestimonies.jsx
import React, { useEffect, useState } from "react";
import api from "../../../services/api";
import { motion } from "framer-motion";

/*
  AdminTestimonies (updated)
  - Tabs: Pending | Approved | (Rejected - requires backend route)
  - Uses existing endpoints:
    GET /testimonies/admin/pending
    GET /testimonies?page=1&limit=100   (approved)
    POST /testimonies/:id/approve
    POST /testimonies/:id/reject   { reason }
    PUT  /testimonies/:id/feature  { featured: true/false }   (note: your controller uses POST or PUT; this uses PUT)
    DELETE /testimonies/:id
*/

function ActionButton({ children, onClick, disabled, className }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`px-3 py-1 text-xs rounded ${className || "bg-celestial-100 text-celestial-700"}`}
    >
      {children}
    </button>
  );
}

export default function AdminTestimonies() {
  const [tab, setTab] = useState("pending"); // pending | approved | rejected
  const [loading, setLoading] = useState(false);

  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const [rejected, setRejected] = useState([]);

  const [selected, setSelected] = useState(null);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState("");

  // load pending
  const loadPending = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.instance.get("/testimonies/admin/pending");
      const list = res.data.items || res.data || [];
      setPending(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("loadPending:", err);
      setError("Failed to load pending testimonies.");
      setPending([]);
    } finally {
      setLoading(false);
    }
  };

  // load approved (we request a large limit so admin sees them all)
  const loadApproved = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.instance.get("/testimonies?page=1&limit=200");
      // controller returns { items, total, ... } or array
      if (Array.isArray(res.data)) {
        setApproved(res.data);
      } else if (res.data.items) {
        setApproved(res.data.items);
      } else {
        setApproved(res.data || []);
      }
    } catch (err) {
      console.error("loadApproved:", err);
      setError("Failed to load approved testimonies.");
      setApproved([]);
    } finally {
      setLoading(false);
    }
  };

  // Attempt to load rejected via admin/all (backend must provide this endpoint).
  // If endpoint missing the call will fail — but it's provided as a helper for future backend change.
  const loadRejected = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.instance.get("/testimonies/admin/all?status=rejected");
      // expect { items } or array
      const list = res.data.items || res.data || [];
      setRejected(Array.isArray(list) ? list.filter(i => i.status === "rejected") : []);
    } catch (err) {
      console.warn("loadRejected failed (backend may not expose admin/all):", err);
      setError("Rejected list unavailable. Add backend admin listing to view rejected items.");
      setRejected([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // load both lists on mount
    loadPending();
    loadApproved();
    // intentionally do not auto-load rejected (backend missing)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // common action wrappers
  const approve = async (id) => {
    if (!window.confirm("Approve this testimony?")) return;
    setProcessingId(id);
    try {
      await api.instance.post(`/testimonies/${id}/approve`);
      await loadPending();
      await loadApproved();
      setSelected(null);
    } catch (err) {
      console.error("approve error:", err);
      alert(err.response?.data?.message || "Failed to approve. See console.");
    } finally {
      setProcessingId(null);
    }
  };

  const reject = async (id) => {
    const reason = window.prompt("Rejection reason (optional):", "Not appropriate");
    if (reason === null) return;
    setProcessingId(id);
    try {
      await api.instance.post(`/testimonies/${id}/reject`, { reason });
      await loadPending();
      await loadApproved();
      setSelected(null);
    } catch (err) {
      console.error("reject error:", err);
      alert(err.response?.data?.message || "Failed to reject. See console.");
    } finally {
      setProcessingId(null);
    }
  };

  const toggleFeature = async (id, current) => {
    setProcessingId(id);
    try {
      // your controller expects { featured } — the route in your routes file uses PUT; some earlier snippets used POST
      await api.instance.put(`/testimonies/${id}/feature`, { featured: !current });
      // refresh lists (featured affects ordering)
      await loadPending();
      await loadApproved();
    } catch (err) {
      console.error("feature toggle error:", err);
      alert(err.response?.data?.message || "Failed to update featured. See console.");
    } finally {
      setProcessingId(null);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this testimony? This action cannot be undone.")) return;
    setProcessingId(id);
    try {
      await api.instance.delete(`/testimonies/${id}`);
      // refresh all visible lists
      await loadPending();
      await loadApproved();
      await loadRejected();
      setSelected(null);
    } catch (err) {
      console.error("delete error:", err);
      alert(err.response?.data?.message || "Failed to delete. See console.");
    } finally {
      setProcessingId(null);
    }
  };

  const renderListItem = (t) => (
    <motion.div key={t._id} layout className="p-4 bg-white rounded-xl2 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">{t.title}</div>
              <div className="text-xs text-gray-500">
                {t.createdBy?.fullName || t.createdBy?.email || "Unknown"}
              </div>
            </div>

            <div className="text-right text-xs text-gray-500">
              {new Date(t.createdAt).toLocaleString()}
            </div>
          </div>

          <p className="mt-2 text-sm text-gray-700 line-clamp-3">{t.content}</p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <ActionButton onClick={() => setSelected(t)} className="bg-white border text-gray-700">View</ActionButton>

          {t.status === "pending" && (
            <>
              <ActionButton onClick={() => approve(t._id)} className="bg-green-100 text-green-700" disabled={processingId === t._id}>
                {processingId === t._id ? "..." : "Approve"}
              </ActionButton>
              <ActionButton onClick={() => reject(t._id)} className="bg-red-100 text-red-700" disabled={processingId === t._id}>
                {processingId === t._id ? "..." : "Reject"}
              </ActionButton>
            </>
          )}

          {/* Approve/Reject not shown for approved or rejected items; show delete + feature */}
          <ActionButton onClick={() => toggleFeature(t._id, !!t.featured)} className="bg-yellow-100 text-yellow-700" disabled={processingId === t._id}>
            {t.featured ? "Unfeature" : "Feature"}
          </ActionButton>

          <ActionButton onClick={() => remove(t._id)} className="bg-red-50 text-red-700" disabled={processingId === t._id}>
            {processingId === t._id ? "..." : "Delete"}
          </ActionButton>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-celestial-700">Testimonies — Moderation</h2>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-md shadow-sm bg-white">
            <button onClick={() => setTab("pending")} className={`px-3 py-2 ${tab === "pending" ? "bg-celestial-500 text-white" : "text-gray-700"}`}>Pending</button>
            <button onClick={() => setTab("approved")} className={`px-3 py-2 ${tab === "approved" ? "bg-celestial-500 text-white" : "text-gray-700"}`}>Approved</button>
            <button onClick={() => { setTab("rejected"); loadRejected(); }} className={`px-3 py-2 ${tab === "rejected" ? "bg-celestial-500 text-white" : "text-gray-700"}`}>Rejected</button>
          </div>

          <button onClick={() => { loadPending(); loadApproved(); loadRejected(); }} className="px-3 py-2 bg-white border rounded-md">Refresh</button>
        </div>
      </div>

      {error && <div className="p-3 bg-red-50 text-red-700 rounded">{error}</div>}

      {loading ? (
        <div className="text-gray-500">Loading…</div>
      ) : tab === "pending" ? (
        pending.length === 0 ? <div className="text-gray-500">No pending testimonies.</div> : <div className="grid gap-3">{pending.map(renderListItem)}</div>
      ) : tab === "approved" ? (
        approved.length === 0 ? <div className="text-gray-500">No approved testimonies.</div> : <div className="grid gap-3">{approved.map(renderListItem)}</div>
      ) : (
        // Rejected tab — backend endpoint may not exist yet
        <>
          {rejected.length === 0 ? (
            <div className="text-gray-500">
              No rejected testimonies loaded. If you want rejected items to be listed here, add a backend admin listing endpoint (GET /testimonies/admin/all or support `?status=rejected`).
              <div className="mt-2">
                <button onClick={loadRejected} className="px-3 py-2 bg-white border rounded">Try load rejected</button>
              </div>
            </div>
          ) : (
            <div className="grid gap-3">{rejected.map(renderListItem)}</div>
          )}
        </>
      )}

      {/* Selected modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl p-6 rounded-xl2 shadow-lg relative">
            <button onClick={() => setSelected(null)} className="absolute right-3 top-3 text-gray-500">✕</button>
            <h3 className="text-lg font-bold">{selected.title}</h3>
            <div className="text-xs text-gray-500 mb-2">{selected.createdBy?.fullName || selected.createdBy?.email} — {new Date(selected.createdAt).toLocaleString()}</div>
            <div className="prose max-w-none mt-3">{selected.content}</div>

            {selected.externalUrl && (
              <div className="mt-4">
                <div className="text-sm font-medium">External media:</div>
                <a href={selected.externalUrl} target="_blank" rel="noreferrer" className="text-celestial-600 underline text-sm">{selected.externalUrl}</a>
              </div>
            )}

            {selected.fileUrl && (
              <div className="mt-4">
                <div className="text-sm font-medium">Uploaded file:</div>
                <a href={selected.fileUrl} target="_blank" rel="noreferrer" className="text-celestial-600 underline text-sm">{selected.fileUrl}</a>
              </div>
            )}

            <div className="flex gap-2 justify-end mt-6">
              <button onClick={() => setSelected(null)} className="px-3 py-2 bg-gray-100 rounded">Close</button>
              {selected.status === "pending" && (
                <>
                  <button onClick={() => approve(selected._id)} className="px-3 py-2 bg-green-500 text-white rounded">Approve</button>
                  <button onClick={() => reject(selected._id)} className="px-3 py-2 bg-red-500 text-white rounded">Reject</button>
                </>
              )}
              <button onClick={() => remove(selected._id)} className="px-3 py-2 bg-red-600 text-white rounded">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
