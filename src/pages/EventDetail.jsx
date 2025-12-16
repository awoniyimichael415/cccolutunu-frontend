// src/pages/EventDetail.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [registering, setRegistering] = useState(false);
  const [success, setSuccess] = useState(false);

  const load = async () => {
    try {
      let res;
      try {
        res = await axios.get(`/events/${id}`);
      } catch {
        res = await axios.get(`/event/${id}`);
      }
      setEvent(res.data);
    } catch (err) {
      console.error(err);
      setEvent(null);
    }
  };

  const register = async () => {
    setRegistering(true);
    try {
      await axios.post(`/events/${id}/register`);
      setSuccess(true);
    } catch (err) {
      alert("Registration failed.");
    }
    setRegistering(false);
  };

  useEffect(() => {
    load();
  }, [id]);

  if (!event)
    return <div className="p-6 text-gray-500">Event not found.</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">

      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl2 shadow-soft overflow-hidden">
        {/* Banner */}
        {event.bannerImage || event.bannerUrl ? (
          <img
            src={event.bannerImage || event.bannerUrl}
            alt={event.title}
            className="w-full h-64 object-cover"
          />
        ) : (
          <div className="h-64 w-full bg-celestial-100" />
        )}

        <div className="p-6 space-y-4">
          <h1 className="text-2xl font-bold text-celestial-700">{event.title}</h1>

          <div className="text-gray-500 text-sm">
            {new Date(event.date).toDateString()}  
            {event.time ? ` • ${event.time}` : ""}
          </div>

          {event.venue && (
            <div className="text-gray-600">
              <span className="font-medium">Venue:</span> {event.venue}
            </div>
          )}

          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {event.description}
          </p>

          {/* Registration Button */}
          {event.registrationRequired ? (
            <>
              {success ? (
                <div className="p-3 bg-green-100 text-green-700 rounded-md">
                  Registration successful!
                </div>
              ) : (
                <button
                  onClick={register}
                  disabled={registering}
                  className="px-4 py-2 bg-celestial-500 text-white rounded-md"
                >
                  {registering ? "Registering..." : "Register"}
                </button>
              )}
            </>
          ) : null}

          <div>
            <Link to="/events" className="text-sm text-gray-500">
              ← Back to events
            </Link>
          </div>
        </div>
      </motion.div>

    </div>
  );
}
