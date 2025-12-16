// src/pages/admin/donations/AdminDonations.jsx
import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { motion } from "framer-motion";

/**
 * Admin Donations Management
 * - Fetches donations from GET /donations
 * - Filter by gateway and date range
 * - Search by email/reference
 * - Export current view to CSV (client-side)
 */

function formatCurrency(amount) {
  // if backend stores in cents adjust accordingly; here we assume major unit
  return `₦${Number(amount).toLocaleString()}`;
}

function downloadBlob(filename, content) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
}

function toCSV(rows) {
  if (!rows || rows.length === 0) return "";
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")];
  for (const r of rows) {
    const vals = headers.map((h) => {
      let v = r[h] ?? "";
      // escape quotes, commas, newlines
      v = String(v).replace(/"/g, '""');
      if (v.includes(",") || v.includes("\n")) v = `"${v}"`;
      return v;
    });
    lines.push(vals.join(","));
  }
  return lines.join("\n");
}

export default function AdminDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  // filters
  const [gateway, setGateway] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [search, setSearch] = useState("");

  const loadDonations = async () => {
    setLoading(true);
    try {
      // If your backend supports query params for filtering you can add them here.
      // For safety we'll fetch all and filter client-side.
      const res = await axios.get("/donations");
      setDonations(Array.isArray(res.data) ? res.data : res.data.items || []);
    } catch (err) {
      console.error("Failed to load donations:", err);
      setDonations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDonations();
  }, []);

  // client-side filtering
  const filtered = donations.filter((d) => {
    if (gateway && String(d.paymentGateway || "").toLowerCase() !== gateway.toLowerCase()) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!String(d.email || "").toLowerCase().includes(q) &&
          !String(d.reference || "").toLowerCase().includes(q) &&
          !String(d.name || "").toLowerCase().includes(q)) return false;
    }
    if (fromDate) {
      const created = new Date(d.createdAt || d.date || d.createdAt);
      if (created < new Date(fromDate)) return false;
    }
    if (toDate) {
      const created = new Date(d.createdAt || d.date || d.createdAt);
      // include the whole day
      const to = new Date(toDate);
      to.setHours(23,59,59,999);
      if (created > to) return false;
    }
    return true;
  });

  const exportCsv = () => {
    if (!filtered.length) {
      alert("No donations to export.");
      return;
    }
    const rows = filtered.map((d) => ({
      id: d._id,
      name: d.name || d.fullName || "",
      email: d.email || "",
      phone: d.phone || "",
      amount: d.amount || d.value || "",
      currency: d.currency || "NGN",
      gateway: d.paymentGateway || d.gateway || "",
      reference: d.reference || d.txnRef || d.transactionId || "",
      status: d.status || d.paymentStatus || "",
      purpose: d.purpose || d.type || "",
      createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : ""
    }));

    const csv = toCSV(rows);
    downloadBlob(`donations_${new Date().toISOString().slice(0,10)}.csv`, csv);
  };

  const renderRow = (d) => (
    <motion.div key={d._id} layout className="p-3 bg-white rounded-xl2 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">{d.name || d.fullName || (d.email || "Anonymous")}</div>
              <div className="text-xs text-gray-500">{d.email || "—"}</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold">{formatCurrency(d.amount || 0)}</div>
              <div className="text-xs text-gray-500">{new Date(d.createdAt || d.date || d.createdAt).toLocaleString()}</div>
            </div>
          </div>

          <div className="mt-2 text-sm text-gray-600">
            <div>Gateway: <span className="font-medium">{d.paymentGateway || d.gateway || "—"}</span></div>
            <div>Reference: <span className="font-medium">{d.reference || d.txnRef || "—"}</span></div>
            {d.purpose && <div>Purpose: <span className="font-medium">{d.purpose}</span></div>}
          </div>
        </div>

        <div className="flex flex-col gap-2 items-end">
          <div className={`text-xs px-2 py-1 rounded ${d.status === "success" || d.status === "paid" ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
            {d.status || d.paymentStatus || "unknown"}
          </div>
          <button
            className="btn btn-ghost text-xs"
            onClick={async () => {
              // If you want to open full details or refund, add endpoint here.
              // For now we'll show raw JSON in a popup
              alert(JSON.stringify(d, null, 2));
            }}
          >
            Details
          </button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-celestial-700">Donations</h2>
        <div className="flex items-center gap-2">
          <button onClick={exportCsv} className="px-3 py-2 bg-celestial-500 text-white rounded-md">Export CSV</button>
          <button onClick={loadDonations} className="px-3 py-2 bg-white border rounded-md">Refresh</button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl2 shadow-soft grid grid-cols-1 md:grid-cols-4 gap-3">
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search email or reference" className="input input-bordered" />
        <select value={gateway} onChange={e=>setGateway(e.target.value)} className="input input-bordered">
          <option value="">All Gateways</option>
          {/* you can add static gateway options or derive from data */}
          <option value="Paystack">Paystack</option>
          <option value="Flutterwave">Flutterwave</option>
          <option value="Manual">Manual</option>
        </select>
        <input value={fromDate} onChange={e=>setFromDate(e.target.value)} type="date" className="input input-bordered" />
        <input value={toDate} onChange={e=>setToDate(e.target.value)} type="date" className="input input-bordered" />
      </div>

      {/* List */}
      <div className="grid gap-3">
        {loading ? <div className="text-gray-500">Loading...</div> : (filtered.length === 0 ? <div className="text-gray-500">No donations found.</div> : filtered.map(renderRow))}
      </div>
    </div>
  );
}
