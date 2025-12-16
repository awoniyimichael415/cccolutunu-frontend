// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

/**
 * Home page (user-facing)
 * - Shows welcome, latest announcements, upcoming events/services
 * - Livestream preview when active
 * - Latest gallery (photos)
 * - Quick navigation (Give, Watch Live, Service Schedule)
 *
 * Resilient to small backend path differences by trying several endpoints.
 */

export default function Home() {
  const [settings, setSettings] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [livestream, setLivestream] = useState(null);
  const [schedule, setSchedule] = useState([]);
  const [verse, setVerse] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);

      // SETTINGS (church info, weeklyVerse may be stored here)
      try {
        const res = await axios.get("/settings");
        if (res?.data) {
          setSettings(res.data);
          if (res.data.weeklyVerse) setVerse(res.data.weeklyVerse);
        }
      } catch (err) {
        // ignore
      }

      // ANNOUNCEMENTS (try common endpoints)
      try {
        let res;
        try {
          res = await axios.get("/announcements?limit=5");
        } catch (e) {
          res = await axios.get("/announcements");
        }
        const data = Array.isArray(res.data) ? res.data : res.data.items || [];
        setAnnouncements(data.slice(0, 5));
      } catch (err) {
        console.warn("Announcements load failed", err);
        setAnnouncements([]);
      }

      // EVENTS / UPCOMING SERVICES
      try {
        let res;
        try {
          res = await axios.get("/events/upcoming");
        } catch (e) {
          res = await axios.get("/events");
        }
        const data = Array.isArray(res.data) ? res.data : res.data.items || [];
        // sort by date ascending and pick next 6
        const sorted = data
          .slice()
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .filter(ev => ev.date && new Date(ev.date) >= new Date());
        setEvents(sorted.slice(0, 6));
      } catch (err) {
        console.warn("Events load failed", err);
        setEvents([]);
      }

      // GALLERY (latest photos)
      try {
        let res;
        try {
          res = await axios.get("/gallery?latest=6");
        } catch (e) {
          res = await axios.get("/gallery");
        }
        const data = Array.isArray(res.data) ? res.data : res.data.items || [];
        setGallery(data.slice(0, 6));
      } catch (err) {
        console.warn("Gallery load failed", err);
        setGallery([]);
      }

      // LIVESTREAM
      try {
        const res = await axios.get("/livestream");
        if (res?.data) setLivestream(res.data);
      } catch (err) {
        // ignore
      }

      // SERVICE SCHEDULE (try multiple endpoints)
      try {
        let res;
        try {
          res = await axios.get("/service-schedule");
        } catch (e1) {
          try {
            res = await axios.get("/schedule");
          } catch (e2) {
            res = await axios.get("/events"); // fallback: pick weekly recurring services if tagged
          }
        }
        const data = Array.isArray(res.data) ? res.data : res.data.items || [];
        // Prefer explicit schedule list; otherwise filter events tagged as "Service"
        let sched = data;
        if (sched.length && sched[0].dayOfWeek) {
          // assume schedule entries
          setSchedule(sched.slice(0, 10));
        } else {
          const services = sched.filter(s => (s.category || "").toLowerCase().includes("service") || (s.isService));
          setSchedule(services.slice(0, 6));
        }
      } catch (err) {
        console.warn("Schedule load failed", err);
        setSchedule([]);
      }

      // If weekly verse not set from settings, try /verses or /daily-verse
      if (!verse) {
        try {
          const res = await axios.get("/weekly-verse");
          if (res?.data?.verse) setVerse(res.data.verse);
        } catch (e) {
          try {
            const r2 = await axios.get("/daily-verse");
            if (r2?.data?.verse) setVerse(r2.data.verse);
          } catch (e2) {
            // no verse
          }
        }
      }

      setLoading(false);
    })();
  }, []);

  const brandPrimary = "text-celestial-700";
  const brandBg = "bg-gradient-to-r from-celestial-50 via-white to-white";

  return (
    <div className="min-h-screen px-4 py-6 max-w-7xl mx-auto">
      <div className={`rounded-2xl p-6 ${brandBg} shadow-sm`}>
        <div className="md:flex md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-4">
            <img src="/logo.png" alt="CCC Olutunu" className="h-16 w-16 object-contain rounded-md" />
            <div>
              <div className={`text-xl font-extrabold ${brandPrimary}`}>{settings?.churchName || "CCC OLUTUNU CATHEDRAL"}</div>
              <div className="text-sm text-gray-600">{settings?.motto || "A place to worship, grow and serve"}</div>
            </div>
          </div>

          <div className="mt-4 md:mt-0 flex gap-3 flex-wrap">
            <Link to="/give" className="px-4 py-2 rounded-md bg-celestial-500 text-white shadow">Give</Link>
            <Link to="/livestream" className="px-4 py-2 rounded-md bg-white border text-celestial-700">Watch Live</Link>
            <Link to="/events" className="px-4 py-2 rounded-md bg-white border text-celestial-700">Service Schedule</Link>
            <Link to="/media" className="px-4 py-2 rounded-md bg-white border text-celestial-700">Media Library</Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Left column (Announcements + Verse + Quick) */}
        <div className="lg:col-span-1 space-y-6">
          {/* Announcements */}
          <motion.div initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} className="bg-white p-4 rounded-xl2 shadow-soft">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-celestial-700">Latest Announcements</h3>
              <Link to="/announcements" className="text-sm text-gray-500">See all</Link>
            </div>

            <div className="mt-3 space-y-3">
              {loading ? (
                <div className="text-gray-500">Loading...</div>
              ) : announcements.length === 0 ? (
                <div className="text-gray-500">No announcements yet.</div>
              ) : (
                announcements.map(a => (
                  <div key={a._id || a.id} className="border-b last:border-0 pb-3">
                    <div className="font-medium">{a.title}</div>
                    <div className="text-sm text-gray-600 line-clamp-2">{a.message || a.body}</div>
                    <div className="text-xs text-gray-400 mt-1">{new Date(a.createdAt || a.date || a._createdAt).toLocaleString()}</div>
                  </div>
                ))
              )}
            </div>
          </motion.div>

          {/* Weekly Verse */}
          <motion.div initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} className="bg-white p-4 rounded-xl2 shadow-soft">
            <h4 className="font-semibold text-celestial-700">Weekly Verse</h4>
            <div className="mt-2 text-sm text-gray-700">
              {verse ? <blockquote className="italic">"{verse}"</blockquote> : <div className="text-gray-500">No verse available.</div>}
            </div>
          </motion.div>

          {/* Quick Links / small widgets */}
          <motion.div initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} className="bg-white p-4 rounded-xl2 shadow-soft">
            <h4 className="font-semibold text-celestial-700">Quick Links</h4>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link to="/give" className="p-3 rounded-md bg-celestial-50 text-celestial-700 text-center">Give</Link>
              <Link to="/livestream" className="p-3 rounded-md bg-white border text-center">Watch Live</Link>
              <Link to="/events" className="p-3 rounded-md bg-white border text-center">Schedule</Link>
              <Link to="/media" className="p-3 rounded-md bg-white border text-center">Media</Link>
            </div>
          </motion.div>
        </div>

        {/* Middle column (Main feature - Event or Livestream preview) */}
        <div className="lg:col-span-1 space-y-6">
          {/* Live / Next Service card */}
          <motion.div initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} className="bg-white p-4 rounded-xl2 shadow-soft">
            {livestream && livestream.isLive ? (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-celestial-700">Now Live</h3>
                  <span className="text-xs text-green-700 bg-green-50 px-2 py-1 rounded">LIVE</span>
                </div>
                <div className="mt-3">
                  <div className="aspect-video bg-black rounded-md overflow-hidden">
                    <iframe src={livestream.url} title="Livestream" className="w-full h-full" allowFullScreen />
                  </div>
                  <div className="mt-3 text-sm text-gray-600">{livestream.title}</div>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-celestial-700">Next Service / Featured Event</h3>
                  <Link to="/events" className="text-sm text-gray-500">All events</Link>
                </div>

                {events.length > 0 ? (
                  <div className="mt-3 space-y-3">
                    <div className="flex items-start gap-3">
                      {events[0].bannerImage || events[0].bannerUrl ? (
                        <img src={events[0].bannerImage || events[0].bannerUrl} alt={events[0].title} className="h-24 w-36 object-cover rounded-md" />
                      ) : (
                        <div className="h-24 w-36 bg-celestial-50 rounded-md flex items-center justify-center text-celestial-700">Event</div>
                      )}

                      <div className="flex-1">
                        <div className="font-semibold">{events[0].title}</div>
                        <div className="text-sm text-gray-500">{new Date(events[0].date).toDateString()} {events[0].time || ""}</div>
                        <div className="text-sm text-gray-600 mt-2 line-clamp-3">{events[0].description}</div>

                        <div className="mt-3 flex gap-2">
                          <Link to={`/events/${events[0]._id || events[0].id}`} className="px-3 py-2 bg-celestial-500 text-white rounded-md">View & Register</Link>
                          <Link to="/events" className="px-3 py-2 bg-white border rounded-md">All Events</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 text-gray-500">No upcoming events found.</div>
                )}
              </>
            )}
          </motion.div>

          {/* Service Schedule quick view */}
          <motion.div initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} className="bg-white p-4 rounded-xl2 shadow-soft">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-celestial-700">Service Schedule</h3>
              <Link to="/events" className="text-sm text-gray-500">Full schedule</Link>
            </div>

            <div className="mt-3 space-y-2">
              {schedule.length === 0 ? (
                <div className="text-gray-500">No schedule available.</div>
              ) : (
                schedule.slice(0, 6).map((s, i) => (
                  <div key={s._id || s.id || i} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{s.title || s.name || "Service"}</div>
                      <div className="text-xs text-gray-500">{s.dayOfWeek ? `${s.dayOfWeek} • ${s.time}` : (s.date ? new Date(s.date).toDateString() : "")}</div>
                    </div>
                    <div className="text-xs text-gray-500">{s.venue || s.location || ""}</div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>

        {/* Right column (Gallery + small widgets) */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} className="bg-white p-4 rounded-xl2 shadow-soft">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-celestial-700">Gallery</h3>
              <Link to="/media" className="text-sm text-gray-500">View all</Link>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {gallery.length === 0 ? (
                <div className="text-gray-500 col-span-3">No photos yet.</div>
              ) : (
                gallery.map((g, idx) => (
                  <div key={g._id || g.id || idx} className="h-20 w-full overflow-hidden rounded-md">
                    <img src={g.url || g.image || g.bannerUrl} alt={g.title || ""} className="w-full h-full object-cover" />
                  </div>
                ))
              )}
            </div>
          </motion.div>

          <motion.div initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} className="bg-white p-4 rounded-xl2 shadow-soft">
            <h3 className="font-semibold text-celestial-700">About</h3>
            <div className="mt-2 text-sm text-gray-600">
              {settings?.about ? settings.about.slice(0, 280) : "Welcome to CCC Olutunu Cathedral. Join us for worship, fellowship and growth."}
            </div>
            <div className="mt-3">
              <Link to="/about" className="text-celestial-700 text-sm">Learn more →</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
