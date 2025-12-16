import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const [prayerOpen, setPrayerOpen] = useState(false);

  const togglePrayerDropdown = () => setPrayerOpen(!prayerOpen);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="CCC OLUTUNU CATHEDRAL" className="h-10 w-10 object-contain"/>
              <div className="leading-tight">
                <div className="font-bold text-celestial-700">CCC OLUTUNU CATHEDRAL</div>
                <div className="text-xs text-gray-500">Celestial Church of Christ</div>
              </div>
            </Link>
          </div>

          {/* NAV */}
          <nav className="hidden md:flex items-center gap-4">

            <Link to="/" className="text-sm text-gray-700 hover:text-celestial-600">Home</Link>
            <Link to="/announcements" className="text-sm text-gray-700 hover:text-celestial-600">Announcements</Link>
            <Link to="/events" className="text-sm text-gray-700 hover:text-celestial-600">Events</Link>
            <Link to="/media" className="text-sm text-gray-700 hover:text-celestial-600">Media</Link>
            <Link to="/testimonies" className="text-sm text-gray-700 hover:text-celestial-600">Testimonies</Link>

            {/* =======================
                ✅ PRAYER DROPDOWN (CLICK)
            ======================= */}
            <div className="relative">
              <button
                onClick={togglePrayerDropdown}
                className="text-sm text-gray-700 hover:text-celestial-600 focus:outline-none flex items-center"
              >
                Prayer ▾
              </button>

              {prayerOpen && (
                <div
                  className="absolute mt-2 bg-white shadow-lg border rounded-lg w-44 py-2 z-50"
                >
                  <Link
                    to="/prayer/submit"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setPrayerOpen(false)}
                  >
                    Submit Prayer
                  </Link>

                  <Link
                    to="/prayer/requests"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setPrayerOpen(false)}
                  >
                    My Requests
                  </Link>
                </div>
              )}
            </div>

            <Link to="/give" className="text-sm text-gray-700 hover:text-celestial-600">Give</Link>
            <Link to="/groups" className="text-sm text-gray-700 hover:text-celestial-600">My Group</Link>
            <Link to="/contact" className="text-sm text-gray-700 hover:text-celestial-600">Contact</Link>
            <Link to="/profile" className="text-sm text-gray-700 hover:text-celestial-600">Profile</Link>
          </nav>

          {/* AUTH BUTTONS */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link to="/admin" className="btn btn-ghost px-3 py-1 text-sm">Dashboard</Link>
                <button onClick={logout} className="btn btn-primary text-sm">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost text-sm">Login</Link>
                <Link to="/register" className="btn btn-primary text-sm">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
