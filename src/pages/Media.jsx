// src/pages/Media.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Media() {
  const [sermons, setSermons] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);

    /* SERMONS */
    try {
      let res;
      try {
        res = await axios.get("/sermons?limit=8");
      } catch {
        res = await axios.get("/sermons");
      }
      const data = Array.isArray(res.data) ? res.data : res.data.items || [];
      setSermons(data.slice(0, 8));
    } catch (err) {
      console.error("sermons load failed", err);
    }

    /* GALLERY */
    try {
      let res;
      try {
        res = await axios.get("/gallery?limit=6");
      } catch {
        res = await axios.get("/gallery");
      }
      const data = Array.isArray(res.data) ? res.data : res.data.items || [];
      setGallery(data.slice(0, 6));
    } catch (err) {}

    /* RESOURCE CENTER */
    try {
      let res;
      try {
        res = await axios.get("/resources?limit=10");
      } catch {
        // fallback to individual resource endpoints
        const hymns = await axios.get("/resources/hymns");
        const rules = await axios.get("/resources/covenant-rules");
        const studies = await axios.get("/resources/studies");
        res = { data: [...hymns.data, ...rules.data, ...studies.data] };
      }
      const data = Array.isArray(res.data) ? res.data : res.data.items || [];
      setResources(data.slice(0, 9));
    } catch (err) {
      console.error("resource center load failed", err);
    }

    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-10">

      {/* HEADER */}
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-celestial-700">
          Media & Resources
        </h1>
        <p className="text-gray-600 mt-1">Sermons, photos, videos, hymns and more.</p>

        <Link 
          to="/livestream"
          className="mt-4 inline-block px-4 py-2 bg-celestial-500 text-white rounded-md shadow"
        >
          Watch Live
        </Link>
      </div>

      {/* SERMONS */}
      <section>
        <h2 className="text-xl font-semibold text-celestial-700 mb-3">Latest Sermons</h2>

        {loading ? (
          <div className="text-gray-500">Loading sermons...</div>
        ) : sermons.length === 0 ? (
          <div className="text-gray-500">No sermons uploaded yet.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sermons.map((s) => (
              <motion.div
                key={s._id || s.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl2 shadow-soft p-4"
              >
                <div className="font-semibold text-celestial-700">{s.title}</div>
                <div className="text-sm text-gray-500">
                  {s.preacher || "Unknown"} • {new Date(s.date).toDateString()}
                </div>

                {/* Audio Player */}
                {s.audioUrl && (
                  <audio controls className="mt-3 w-full">
                    <source src={s.audioUrl} />
                  </audio>
                )}

                {/* Video Player */}
                {s.videoUrl && (
                  <div className="mt-3 aspect-video bg-black rounded-md overflow-hidden">
                    <iframe
                      src={s.videoUrl}
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                )}

                <Link
                  to={`/sermons/${s._id || s.id}`}
                  className="mt-3 inline-block px-3 py-1 text-sm bg-celestial-500 text-white rounded-md"
                >
                  Full Details
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* PHOTO GALLERY */}
      <section>
        <h2 className="text-xl font-semibold text-celestial-700 mb-3">Photo Gallery</h2>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {gallery.length === 0 ? (
            <div className="text-gray-500 col-span-6">No photos available.</div>
          ) : (
            gallery.map((g, i) => (
              <motion.div
                key={g._id || g.id || i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-24 w-full overflow-hidden rounded-md"
              >
                <img
                  src={g.url || g.image || g.bannerUrl}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))
          )}
        </div>

        <div className="mt-3">
          <Link to="/gallery" className="text-sm text-gray-500">
            View full gallery →
          </Link>
        </div>
      </section>

      {/* RESOURCE CENTER */}
      <section>
        <h2 className="text-xl font-semibold text-celestial-700 mb-3">Resource Center</h2>

        {resources.length === 0 ? (
          <div className="text-gray-500">No resources uploaded.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.map((r, i) => (
              <motion.div
                key={r._id || r.id || i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-white rounded-xl2 shadow-soft flex items-start justify-between"
              >
                <div>
                  <div className="font-semibold text-celestial-700">{r.title}</div>
                  <div className="text-sm text-gray-500">{r.type}</div>
                </div>

                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-celestial-500 text-white rounded-md text-sm"
                >
                  View
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
