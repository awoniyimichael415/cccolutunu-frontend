import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function Header() {
  const { user, logout } = useContext(AuthContext);

  const [prayerOpen, setPrayerOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const togglePrayerDropdown = () => setPrayerOpen(!prayerOpen);
  const toggleMobileMenu = () => setMobileOpen(!mobileOpen);

  const closeAll = () => {
    setPrayerOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="CCC OLUTUNU CATHEDRAL"
              className="h-10 w-10 object-contain"
            />
            <div className="leading-tight">
              <div className="font-bold text-celestial-700">
                CCC OLUTUNU CATHEDRAL
              </div>
              <div className="text-xs text-gray-500">
                Celestial Church of Christ
              </div>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-4">
            <Link to="/" className="text-sm text-gray-700 hover:text-celestial-600">Home</Link>
            <Link to="/announcements" className="text-sm text-gray-700 hover:text-celestial-600">Announcements</Link>
            <Link to="/events" className="text-sm text-gray-700 hover:text-celestial-600">Events</Link>
            <Link to="/media" className="text-sm text-gray-700 hover:text-celestial-600">Media</Link>
            <Link to="/testimonies" className="text-sm text-gray-700 hover:text-celestial-600">Testimonies</Link>

            {/* PRAYER DROPDOWN */}
            <div className="relative">
              <button
                onClick={togglePrayerDropdown}
                className="text-sm text-gray-700 hover:text-celestial-600 flex items-center"
              >
                Prayer ▾
              </button>

              {prayerOpen && (
                <div className="absolute mt-2 bg-white border rounded-lg shadow-lg w-44 py-2 z-50">
                  <Link
                    to="/prayer/submit"
                    onClick={() => setPrayerOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Submit Prayer
                  </Link>
                  <Link
                    to="/prayer/requests"
                    onClick={() => setPrayerOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-gray-100"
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

          {/* AUTH + MOBILE BUTTON */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Link to="/admin" className="hidden md:inline btn btn-ghost text-sm">
                  Dashboard
                </Link>
                <button onClick={logout} className="hidden md:inline btn btn-primary text-sm">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hidden md:inline btn btn-ghost text-sm">
                  Login
                </Link>
                <Link to="/register" className="hidden md:inline btn btn-primary text-sm">
                  Get Started
                </Link>
              </>
            )}

            {/* MOBILE HAMBURGER */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden text-2xl text-gray-700"
            >
              ☰
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t py-4 space-y-2">
            {[
              ["/", "Home"],
              ["/announcements", "Announcements"],
              ["/events", "Events"],
              ["/media", "Media"],
              ["/testimonies", "Testimonies"],
              ["/give", "Give"],
              ["/groups", "My Group"],
              ["/contact", "Contact"],
              ["/profile", "Profile"]
            ].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                onClick={closeAll}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                {label}
              </Link>
            ))}

            {/* MOBILE PRAYER */}
            <div className="px-4">
              <button
                onClick={togglePrayerDropdown}
                className="w-full text-left text-sm text-gray-700 py-2"
              >
                Prayer ▾
              </button>

              {prayerOpen && (
                <div className="ml-4 border-l pl-4 space-y-1">
                  <Link to="/prayer/submit" onClick={closeAll} className="block text-sm py-1">
                    Submit Prayer
                  </Link>
                  <Link to="/prayer/requests" onClick={closeAll} className="block text-sm py-1">
                    My Requests
                  </Link>
                </div>
              )}
            </div>

            <div className="border-t pt-3 px-4">
              {user ? (
                <>
                  <Link to="/admin" onClick={closeAll} className="block py-2 text-sm">
                    Dashboard
                  </Link>
                  <button onClick={() => { logout(); closeAll(); }} className="btn btn-primary w-full mt-2">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={closeAll} className="block py-2 text-sm">
                    Login
                  </Link>
                  <Link to="/register" onClick={closeAll} className="btn btn-primary w-full mt-2">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
