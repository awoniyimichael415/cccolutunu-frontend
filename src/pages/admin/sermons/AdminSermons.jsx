import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function AdminSermons() {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await axios.get("/sermons");
      setSermons(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const remove = async (id) => {
    if (!confirm("Delete this sermon?")) return;
    try {
      await axios.delete(`/sermons/${id}`);
      load();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-celestial-700">Sermons</h2>
        <Link
          to="/admin/sermons/add"
          className="px-4 py-2 bg-celestial-500 text-white rounded-xl2 shadow-soft"
        >
          + Add Sermon
        </Link>
      </div>

      {loading ? (
        <div className="text-gray-500">Loading sermons...</div>
      ) : sermons.length === 0 ? (
        <div className="text-gray-500">No sermons found.</div>
      ) : (
        <div className="grid gap-4">
          {sermons.map((s) => (
            <motion.div
              key={s._id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-4 rounded-xl2 shadow-soft"
            >
              <div className="font-semibold text-lg">{s.title}</div>
              <div className="text-sm text-gray-600">
                {s.preacher} • {new Date(s.date).toDateString()}
              </div>
              <div className="mt-2 flex gap-2">
                {s.audioUrl && (
                  <audio controls className="w-full">
                    <source src={s.audioUrl} />
                  </audio>
                )}
                {s.videoUrl && (
                  <a
                    href={s.videoUrl}
                    target="_blank"
                    className="text-celestial-600 underline"
                  >
                    Watch Video
                  </a>
                )}
              </div>

              <div className="mt-4 flex gap-3">
                <Link
                  to={`/admin/sermons/edit/${s._id}`}
                  className="px-3 py-1 bg-celestial-100 text-celestial-700 rounded-md"
                >
                  Edit
                </Link>
                <button
                  onClick={() => remove(s._id)}
                  className="px-3 py-1 bg-red-100 text-red-600 rounded-md"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
