// src/pages/Announcements.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Announcements() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        // try a few endpoints; backend usually exposes /announcements
        let res;
        try {
          res = await axios.get("/announcements?limit=100");
        } catch (e) {
          res = await axios.get("/announcements");
        }
        const data = Array.isArray(res.data) ? res.data : res.data.items || [];
        // sort newest first by createdAt / date
        const sorted = data.slice().sort((a, b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0));
        setItems(sorted);
      } catch (err) {
        console.error("Load announcements failed", err);
        setItems([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = items.filter((it) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      (it.title || "").toLowerCase().includes(q) ||
      (it.message || it.body || "").toLowerCase().includes(q)
    );
  });

  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-celestial-700">Announcements</h1>
        <div className="flex items-center gap-2">
          <input
            className="input input-bordered"
            placeholder="Search announcements..."
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {loading ? (
          <div className="text-gray-500">Loading announcements...</div>
        ) : paged.length === 0 ? (
          <div className="text-gray-500">No announcements found.</div>
        ) : (
          paged.map((a) => (
            <motion.div
              key={a._id || a.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-4 rounded-xl2 shadow-soft"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div className="flex-1">
                  <Link to={`/announcements/${a._id || a.id}`} className="text-lg font-semibold text-celestial-700 hover:underline">
                    {a.title}
                  </Link>
                  <div className="text-sm text-gray-500 mt-1">
                    {new Date(a.createdAt || a.date || a._createdAt).toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-700 mt-2 line-clamp-3">{a.message || a.body}</p>
                </div>

                <div className="flex-shrink-0 mt-2 md:mt-0">
                  <Link to={`/announcements/${a._id || a.id}`} className="px-3 py-2 bg-celestial-500 text-white rounded-md">Read</Link>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* pagination controls */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-gray-500">Page {page} of {totalPages}</div>
        <div className="flex gap-2">
          <button disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1 bg-white border rounded-md">Prev</button>
          <button disabled={page === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-3 py-1 bg-white border rounded-md">Next</button>
        </div>
      </div>
    </div>
  );
}
