// src/pages/EventDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../utils/axiosInstance";
import { motion, AnimatePresence } from "framer-motion";

export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 image preview modal
  const [previewImage, setPreviewImage] = useState(null);

  const loadEvent = async () => {
    try {
      const res = await axios.get(`/events/${id}`);
      setEvent(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadEvent();
  }, [id]);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading event...
      </div>
    );
  }

  if (!event) {
    return (
      <div className="p-6 text-center text-red-500">
        Event not found.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">

      {/* 🔹 EVENT BANNER */}
      <div
        className="w-full h-64 md:h-80 rounded-xl2 overflow-hidden bg-gray-100 cursor-pointer"
        onClick={() =>
          event.bannerImage && setPreviewImage(event.bannerImage)
        }
      >
        {event.bannerImage ? (
          <img
            src={event.bannerImage}
            alt={event.title}
            className="w-full h-full object-cover hover:scale-105 transition"
          />
        ) : (
          <div className="w-full h-full bg-celestial-100 flex items-center justify-center text-celestial-700">
            No Banner Image
          </div>
        )}
      </div>

      {/* 🔹 EVENT CONTENT */}
      <div className="space-y-3">
        <h1 className="text-3xl font-extrabold text-celestial-700">
          {event.title}
        </h1>

        <div className="text-gray-500 text-sm">
          {new Date(event.date).toDateString()}
          {event.time && ` • ${event.time}`}
        </div>

        {event.venue && (
          <div className="text-sm text-gray-600">
            📍 {event.venue}
          </div>
        )}

        {event.category && (
          <span className="inline-block px-3 py-1 bg-celestial-100 text-celestial-700 rounded-full text-xs">
            {event.category}
          </span>
        )}

        <p className="text-gray-700 leading-relaxed">
          {event.description}
        </p>
      </div>

      {/* 🔹 IMAGE PREVIEW MODAL */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
          >
            <motion.img
              src={previewImage}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="max-w-full max-h-full object-contain rounded-lg shadow-xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
