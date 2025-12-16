// src/pages/prayer/PrayerRequests.jsx

import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { motion } from "framer-motion";

export default function PrayerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await api.instance.get("/prayer/mine");
      setRequests(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load requests.");
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <p className="text-gray-600">Loading…</p>;

  return (
    <div className="space-y-6 max-w-3xl mx-auto p-4">

      <h1 className="text-2xl font-bold text-celestial-700">
        My Prayer Requests
      </h1>

      {requests.length === 0 ? (
        <p className="text-gray-500 mt-10 text-center">
          You have not submitted any prayer requests yet.
        </p>
      ) : (
        requests.map((req) => (
          <motion.div
            key={req._id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-white rounded-xl2 shadow-soft"
          >
            <h2 className="font-bold text-lg">{req.title}</h2>
            <p className="mt-1 text-gray-600">{req.message}</p>

            <div className="text-sm text-gray-500 mt-2">
              Category: {req.category}
            </div>

            <div className="mt-2">
              <span
                className={`px-3 py-1 rounded-md text-white text-xs ${
                  req.status === "received"
                    ? "bg-blue-500"
                    : req.status === "praying"
                    ? "bg-yellow-500"
                    : "bg-green-600"
                }`}
              >
                {req.status.toUpperCase()}
              </span>
            </div>

            {req.attachment && (
              <div className="mt-3">
                <a
                  href={req.attachment}
                  target="_blank"
                  className="text-celestial-600 underline"
                >
                  View Attachment
                </a>
              </div>
            )}

            {req.adminNote && (
              <div className="mt-3 p-3 bg-gray-50 rounded-md text-sm">
                <strong>Admin Note:</strong> {req.adminNote}
              </div>
            )}

            <div className="text-xs text-gray-500 mt-2">
              Submitted: {new Date(req.createdAt).toLocaleString()}
            </div>
          </motion.div>
        ))
      )}
    </div>
  );
}
