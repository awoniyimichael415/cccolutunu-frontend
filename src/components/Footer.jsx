// src/components/Footer.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { Link } from "react-router-dom";

export default function Footer() {
  const [settings, setSettings] = useState({
    churchName: "CCC Olutunu Cathedral",
    motto: "City of Light",
    logo: "/logo.png",
    address: "",
    phone: "",
    email: "",
    facebook: "",
    instagram: "",
    youtube: "",
  });

  const loadSettings = async () => {
    try {
      const res = await axios.get("/settings");
      setSettings((prev) => ({ ...prev, ...res.data }));
    } catch (err) {
      console.error("Footer settings load failed:", err);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  return (
    <footer className="mt-10 bg-gradient-to-b from-celestial-50 to-white border-t border-celestial-200">
      <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-8">

        {/* LOGO + NAME */}
        <div className="space-y-3 text-center md:text-left">
          <img
            src={settings.logo}
            alt="CCC Logo"
            className="w-20 mx-auto md:mx-0 drop-shadow"
          />

          <h2 className="text-xl font-bold text-celestial-800">
            {settings.churchName}
          </h2>
          <p className="text-gray-600 italic">{settings.motto}</p>
        </div>

        {/* QUICK LINKS */}
        <div className="space-y-3 text-center md:text-left">
          <h3 className="font-semibold text-celestial-800">Quick Links</h3>

          <div className="flex flex-col text-gray-700 space-y-2">
            <Link to="/" className="hover:text-celestial-600">Home</Link>
            <Link to="/about" className="hover:text-celestial-600">About</Link>
            <Link to="/events" className="hover:text-celestial-600">Events</Link>
            <Link to="/announcements" className="hover:text-celestial-600">Announcements</Link>
            <Link to="/media" className="hover:text-celestial-600">Media</Link>
            <Link to="/give" className="hover:text-celestial-600">Give / Donations</Link>
            <Link to="/contact" className="hover:text-celestial-600">Contact</Link>
          </div>
        </div>

        {/* CONTACT INFO */}
        <div className="space-y-3 text-center md:text-left">
          <h3 className="font-semibold text-celestial-800">Contact Us</h3>

          <p className="text-gray-700">{settings.address}</p>
          <p className="text-gray-700">{settings.phone}</p>
          <p className="text-gray-700">{settings.email}</p>

          {/* SOCIAL LINKS */}
          <div className="flex justify-center md:justify-start space-x-4 mt-2">
            {settings.facebook && (
              <a href={settings.facebook} target="_blank" className="text-celestial-700 hover:text-celestial-500">
                <i className="fab fa-facebook text-xl"></i>
              </a>
            )}
            {settings.instagram && (
              <a href={settings.instagram} target="_blank" className="text-celestial-700 hover:text-celestial-500">
                <i className="fab fa-instagram text-xl"></i>
              </a>
            )}
            {settings.youtube && (
              <a href={settings.youtube} target="_blank" className="text-celestial-700 hover:text-celestial-500">
                <i className="fab fa-youtube text-xl"></i>
              </a>
            )}
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="py-4 text-center text-gray-600 border-t border-gray-200 text-sm">
        © {new Date().getFullYear()} {settings.churchName}. All Rights Reserved.
      </div>
    </footer>
  );
}
