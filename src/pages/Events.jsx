// src/pages/Events.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);

    // Load upcoming events
    try {
      let res;
      try {
        res = await axios.get("/events/upcoming");
      } catch (e) {
        res = await axios.get("/events");
      }
      const data = Array.isArray(res.data) ? res.data : res.data.items || [];
      const sorted = data
        .filter(ev => ev.date)
        .sort((a,b) => new Date(a.date) - new Date(b.date));
      setEvents(sorted);
    } catch (err) {
      console.error(err);
    }

    // Load weekly services
    try {
      let res;
      try {
        res = await axios.get("/service-schedule");
      } catch (e) {
        res = await axios.get("/events");
      }
      const list = Array.isArray(res.data) ? res.data : res.data.items || [];

      const weekly = list.filter(x => x.isService || x.dayOfWeek);
      setServices(weekly.slice(0, 10));
    } catch (err) {}

    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-10">

      {/* PAGE HEADER */}
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-celestial-700">
          Events & Services
        </h1>
        <p className="text-gray-600 mt-1">
          Stay updated with upcoming events and weekly services.
        </p>
      </div>

      {/* UPCOMING EVENTS */}
      <section>
        <h2 className="text-xl font-semibold text-celestial-700 mb-3">Upcoming Events</h2>

        {loading ? (
          <div className="text-gray-500">Loading events...</div>
        ) : events.length === 0 ? (
          <div className="text-gray-500">No upcoming events.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((ev) => (
              <motion.div
                key={ev._id || ev.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl2 shadow-soft overflow-hidden"
              >
                <div className="h-40 w-full bg-gray-100 overflow-hidden">
                  {ev.bannerImage || ev.bannerUrl ? (
                    <img
                      src={ev.bannerImage || ev.bannerUrl}
                      className="w-full h-full object-cover"
                      alt={ev.title}
                    />
                  ) : (
                    <div className="w-full h-full bg-celestial-100 flex items-center justify-center text-celestial-700">
                      No Image
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-2">
                  <div className="font-semibold text-celestial-700 text-lg">{ev.title}</div>

                  <div className="text-sm text-gray-500">
                    {new Date(ev.date).toDateString()} • {ev.time || "Time TBA"}
                  </div>

                  <p className="text-sm text-gray-600 line-clamp-3">
                    {ev.description}
                  </p>

                  <div className="pt-3">
                    <Link
                      to={`/events/${ev._id || ev.id}`}
                      className="px-3 py-2 bg-celestial-500 text-white rounded-md text-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* WEEKLY SERVICES */}
      <section>
        <h2 className="text-xl font-semibold text-celestial-700 mb-3">Weekly Services</h2>

        {services.length === 0 ? (
          <div className="text-gray-500">No services available.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <motion.div
                key={s._id || s.id || i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-white rounded-xl2 shadow-soft"
              >
                <div className="font-semibold text-celestial-700">{s.title || s.name}</div>
                <div className="text-sm text-gray-500">
                  {s.dayOfWeek ? `${s.dayOfWeek} • ${s.time}` : new Date(s.date).toDateString()}
                </div>

                <div className="text-sm text-gray-600 mt-2">
                  {s.description || ""}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
