// src/pages/Groups.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Groups() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/groups");
      const data = Array.isArray(res.data) ? res.data : res.data.items || [];
      setGroups(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const filtered = groups.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8">

      {/* HEADER */}
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-celestial-700">Church Groups</h1>
        <p className="text-gray-600 mt-1">Explore ministries & connect with a group.</p>
      </div>

      {/* SEARCH */}
      <div>
        <input
          type="text"
          className="input"
          placeholder="Search groups..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* GROUP LIST */}
      {loading ? (
        <div className="text-gray-500">Loading groups...</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((g) => (
            <motion.div
              key={g._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white shadow-soft rounded-xl2 overflow-hidden"
            >
              {/* Banner */}
              <div className="h-36 w-full bg-gray-100">
                {g.bannerUrl ? (
                  <img
                    src={g.bannerUrl}
                    className="w-full h-full object-cover"
                    alt={g.name}
                  />
                ) : (
                  <div className="h-full w-full bg-celestial-100 flex items-center justify-center text-celestial-700">
                    No Image
                  </div>
                )}
              </div>

              <div className="p-4 space-y-2">
                <div className="text-xl font-semibold text-celestial-700">
                  {g.name}
                </div>
                <p className="text-gray-600 line-clamp-2">{g.description}</p>

                <Link
                  to={`/groups/${g._id}`}
                  className="inline-block mt-2 px-3 py-2 bg-celestial-500 text-white rounded-md text-sm"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}

    </div>
  );
}
