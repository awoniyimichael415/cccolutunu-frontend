// src/pages/admin/tickets/AdminTickets.jsx
import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { motion } from "framer-motion";

/**
 * AdminTickets
 * - GET /events
 * - GET /tickets/event/:eventId
 * - POST /tickets/checkin/:code
 */

function downloadCSV(filename, rows) {
  if (!rows || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")];
  for (const r of rows) {
    const vals = headers.map((h) => {
      let v = r[h] ?? "";
      v = String(v).replace(/"/g, '""');
      if (v.includes(",") || v.includes("\n")) v = `"${v}"`;
      return v;
    });
    lines.push(vals.join(","));
  }
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
}

export default function AdminTickets() {
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState("");
  const [tickets, setTickets] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [loadingTickets, setLoadingTickets] = useState(false);
  const [search, setSearch] = useState("");
  const [manualCode, setManualCode] = useState("");

  // Load events
  const loadEvents = async () => {
    setLoadingEvents(true);
    try {
      const res = await axios.get("/events");
      setEvents(res.data || []);
    } catch (err) {
      console.error("Failed to load events", err);
      setEvents([]);
    } finally {
      setLoadingEvents(false);
    }
  };

  // Load tickets for selected event
  const loadTickets = async (eventId) => {
    if (!eventId) {
      setTickets([]);
      return;
    }
    setLoadingTickets(true);
    try {
      const res = await axios.get(`/tickets/event/${eventId}`);
      // expect array of tickets
      setTickets(res.data || []);
    } catch (err) {
      console.error("Failed to load tickets", err);
      setTickets([]);
    } finally {
      setLoadingTickets(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    if (selectedEventId) loadTickets(selectedEventId);
    else setTickets([]);
  }, [selectedEventId]);

  // Check-in by ticket code
  const checkInByCode = async (code) => {
    if (!code) { alert("Enter a ticket code"); return; }
    try {
      await axios.post(`/tickets/checkin/${encodeURIComponent(code)}`);
      alert("Checked in");
      // refresh list
      if (selectedEventId) loadTickets(selectedEventId);
      setManualCode("");
    } catch (err) {
      console.error("Check-in failed", err);
      alert(err?.response?.data?.error || "Check-in failed");
    }
  };

  // Export visible tickets
  const exportVisible = () => {
    const filtered = filteredTickets.map((t) => ({
      ticketCode: t.ticketCode,
      userName: t.user?.fullName || t.user || "",
      userEmail: t.user?.email || (t.user && t.user.email) || "",
      status: t.status,
      createdAt: t.createdAt ? new Date(t.createdAt).toISOString() : "",
      checkedAt: t.updatedAt ? new Date(t.updatedAt).toISOString() : ""
    }));
    downloadCSV(`tickets_${selectedEventId || "all"}_${new Date().toISOString().slice(0,10)}.csv`, filtered);
  };

  // client-side filter
  const filteredTickets = tickets.filter((t) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      String(t.ticketCode || "").toLowerCase().includes(q) ||
      String(t.user?.fullName || t.user?.name || "").toLowerCase().includes(q) ||
      String(t.user?.email || t.user?.email || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-celestial-700">Event Tickets & Check-in</h2>
          <p className="text-sm text-gray-500">Manage attendees, check-in, and export tickets.</p>
        </div>

        <div className="flex gap-2 items-center">
          <select
            className="input input-bordered"
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
          >
            <option value="">Select event</option>
            {events.map((ev) => (
              <option key={ev._id} value={ev._id}>
                {ev.title} — {new Date(ev.date).toLocaleDateString()}
              </option>
            ))}
          </select>

          <button onClick={() => { loadEvents(); if (selectedEventId) loadTickets(selectedEventId); }} className="px-3 py-2 bg-white border rounded-md">
            Refresh
          </button>
        </div>
      </div>

      {/* Actions: search, manual check-in, export */}
      <div className="grid md:grid-cols-3 gap-3">
        <input
          placeholder="Search ticket code, name, or email"
          className="input input-bordered"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-2">
          <input
            placeholder="Manual check-in code"
            className="input input-bordered flex-1"
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value)}
          />
          <button onClick={() => checkInByCode(manualCode)} className="px-3 py-2 bg-celestial-500 text-white rounded-md">Check-in</button>
        </div>

        <div className="flex justify-end gap-2">
          <button onClick={exportVisible} className="px-3 py-2 bg-celestial-500 text-white rounded-md">Export CSV</button>
        </div>
      </div>

      {/* Tickets list */}
      <div className="space-y-3">
        {loadingTickets ? (
          <div className="text-gray-500">Loading tickets...</div>
        ) : filteredTickets.length === 0 ? (
          <div className="text-gray-500">No tickets found.</div>
        ) : (
          filteredTickets.map((t) => (
            <motion.div key={t._id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-3 rounded-xl2 shadow-soft flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="font-semibold">{t.user?.fullName || t.user?.name || "Guest"}</div>
                    <div className="text-xs text-gray-500">{t.user?.email || ""}</div>
                  </div>

                  <div className="text-xs text-gray-500">
                    {t.ticketCode}
                  </div>
                </div>

                <div className="mt-2 text-sm text-gray-600">
                  Registered: {t.createdAt ? new Date(t.createdAt).toLocaleString() : "—"}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className={`px-3 py-1 rounded-md text-sm ${t.status === "checked-in" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-800"}`}>
                  {t.status}
                </div>

                <button
                  onClick={async () => {
                    if (!confirm("Mark this ticket as checked-in?")) return;
                    try {
                      await axios.post(`/tickets/checkin/${encodeURIComponent(t.ticketCode)}`);
                      alert("Checked in");
                      if (selectedEventId) loadTickets(selectedEventId);
                    } catch (err) {
                      console.error("Check-in failed", err);
                      alert("Check-in failed");
                    }
                  }}
                  className="px-3 py-1 bg-celestial-500 text-white rounded-md"
                >
                  Check-in
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
