// src/pages/resources/Studies.jsx
import React, { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";
import { Link } from "react-router-dom";

export default function Studies() {
  const [studies, setStudies] = useState([]);

  useEffect(() => {
    axios.get("/resources/studies")
      .then((res) => setStudies(res.data))
      .catch((e) => console.error(e));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">

      <h1 className="text-2xl font-bold text-celestial-700">Bible Studies</h1>

      <div className="space-y-3">
        {studies.map((s) => (
          <Link
            key={s._id}
            to={`/resources/view/${s._id}`}
            className="block p-4 bg-white rounded-xl2 shadow-soft hover:bg-celestial-50"
          >
            {s.title}
          </Link>
        ))}
      </div>

    </div>
  );
}
