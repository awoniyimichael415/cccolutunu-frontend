// src/pages/Resources.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Resources() {
  const cards = [
    {
      title: "Hymns",
      link: "/resources/hymns",
      desc: "Celestial Hymns & worship songs.",
    },
    {
      title: "Covenant Rules",
      link: "/resources/rules",
      desc: "Official CCC doctrines & rules.",
    },
    {
      title: "Bible Studies",
      link: "/resources/studies",
      desc: "Teachings & spiritual studies.",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-10">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-celestial-700">
          Resource Center
        </h1>
        <p className="text-gray-600 mt-1">Hymns, covenant rules, studies & more.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-white rounded-xl2 shadow-soft"
          >
            <h2 className="text-xl font-semibold text-celestial-700">{c.title}</h2>
            <p className="text-gray-600 mt-2">{c.desc}</p>

            <Link
              to={c.link}
              className="inline-block mt-4 px-4 py-2 bg-celestial-500 text-white rounded-md"
            >
              Open
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
