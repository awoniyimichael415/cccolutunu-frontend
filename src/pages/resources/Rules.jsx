// src/pages/resources/Rules.jsx
import React, { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";
import { Link } from "react-router-dom";

export default function Rules() {
  const [rules, setRules] = useState([]);

  useEffect(() => {
    axios.get("/resources/covenant-rules")
      .then((res) => setRules(res.data))
      .catch((e) => console.error(e));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">

      <h1 className="text-2xl font-bold text-celestial-700">Covenant Rules</h1>

      <div className="space-y-3">
        {rules.map((r) => (
          <Link
            key={r._id}
            to={`/resources/view/${r._id}`}
            className="block p-4 bg-white rounded-xl2 shadow-soft hover:bg-celestial-50"
          >
            {r.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
