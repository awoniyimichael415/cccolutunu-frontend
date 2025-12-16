// src/pages/About.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { motion } from "framer-motion";

export default function About() {
  const [settings, setSettings] = useState({
    churchName: "CCC Olutunu Cathedral",
    motto: "City of Light",
    about: "",
    mission: "",
    vision: "",
    address: "",
    phone: "",
    email: "",
    logo: "/logo.png"
  });

  const load = async () => {
    try {
      const res = await axios.get("/settings");
      setSettings((prev) => ({ ...prev, ...res.data }));
    } catch (err) {
      console.error("Settings load failed", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-10">

      {/* HEADER */}
      <div className="text-center space-y-2">
        <img
          src={settings.logo}
          alt="church logo"
          className="w-24 mx-auto drop-shadow"
        />

        <h1 className="text-3xl font-extrabold text-celestial-700">
          {settings.churchName}
        </h1>

        <p className="text-gray-500 italic">{settings.motto}</p>
      </div>

      {/* ABOUT SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl2 shadow-soft p-6 space-y-4"
      >
        <h2 className="text-xl font-bold text-celestial-700">About Us</h2>
        <p className="text-gray-700 whitespace-pre-line">
          {settings.about || "Welcome to the Celestial Church of Christ, Olutunu Cathedral."}
        </p>
      </motion.div>

      {/* MISSION */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl2 shadow-soft p-6 space-y-4"
      >
        <h2 className="text-xl font-bold text-celestial-700">Our Mission</h2>
        <p className="text-gray-700 whitespace-pre-line">
          {settings.mission || "To spread the gospel of our Lord Jesus Christ..."}
        </p>
      </motion.div>

      {/* VISION */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl2 shadow-soft p-6 space-y-4"
      >
        <h2 className="text-xl font-bold text-celestial-700">Our Vision</h2>
        <p className="text-gray-700 whitespace-pre-line">
          {settings.vision || "To raise kingdom-minded believers..."}
        </p>
      </motion.div>

      {/* CONTACT INFO */}
      <div className="bg-celestial-50 p-6 rounded-xl2 border border-celestial-200 space-y-2">
        <h3 className="text-lg font-semibold text-celestial-700">Contact Information</h3>
        <div className="text-gray-700">{settings.address}</div>
        <div className="text-gray-700">{settings.phone}</div>
        <div className="text-gray-700">{settings.email}</div>
      </div>
    </div>
  );
}
