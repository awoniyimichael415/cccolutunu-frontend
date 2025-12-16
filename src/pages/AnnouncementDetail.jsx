// src/pages/AnnouncementDetail.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function AnnouncementDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        // fetch single announcement
        let res;
        try {
          res = await axios.get(`/announcements/${id}`);
        } catch (e) {
          // try alternative path
          res = await axios.get(`/announcement/${id}`);
        }
        setItem(res.data);
      } catch (err) {
        console.error("Failed to load announcement", err);
        setItem(null);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div className="p-6 text-gray-500">Loading...</div>;
  if (!item) return <div className="p-6 text-red-500">Announcement not found.</div>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-xl2 shadow-soft">
        <h1 className="text-2xl font-bold text-celestial-700 mb-2">{item.title}</h1>
        <div className="text-sm text-gray-500 mb-4">{new Date(item.createdAt || item.date || item._createdAt).toLocaleString()}</div>

        <div className="prose max-w-none">
          {/* Render message/body; keep simple safe rendering */}
          <p className="text-gray-700 whitespace-pre-wrap">{item.message || item.body || ""}</p>
        </div>

        {item.attachments && item.attachments.length > 0 && (
          <div className="mt-4">
            <h4 className="font-semibold">Attachments</h4>
            <ul className="list-disc ml-5 mt-2">
              {item.attachments.map((att, idx) => (
                <li key={idx}>
                  <a href={att.url || att} target="_blank" rel="noreferrer" className="text-celestial-700">{att.name || att}</a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6">
          <Link to="/announcements" className="text-sm text-gray-500">← Back to announcements</Link>
        </div>
      </motion.div>
    </div>
  );
}
