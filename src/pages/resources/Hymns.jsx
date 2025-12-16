// src/pages/resources/Hymns.jsx
import React, { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";
import { Link } from "react-router-dom";

export default function Hymns() {
  const [hymns, setHymns] = useState([]);
  const [search, setSearch] = useState("");

  const load = async () => {
    try {
      const res = await axios.get("/resources/hymns");
      setHymns(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = hymns.filter((h) =>
    h.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">

      <h1 className="text-2xl font-bold text-celestial-700">Hymns</h1>

      <input
        className="input"
        placeholder="Search hymns..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="space-y-3">
        {filtered.map((h) => (
          <Link
            key={h._id}
            to={`/resources/view/${h._id}`}
            className="block p-4 bg-white rounded-xl2 shadow-soft hover:bg-celestial-50"
          >
            {h.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
