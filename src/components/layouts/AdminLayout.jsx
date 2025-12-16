import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed z-30 inset-y-0 left-0 w-64 bg-white shadow-xl transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-64"} 
          md:translate-x-0 md:static md:shadow-none`}
      >
        <div className="p-4 border-b flex flex-col items-center">
          <img
            src="/logo.png"
            alt="CCC Olutunu"
            className="w-16 h-16 mb-2"
          />
          <h1 className="text-lg font-bold text-blue-700 text-center">
            CCC OLUTUNU CATHEDRAL
          </h1>
        </div>

        <nav className="mt-4">
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `block px-6 py-3 text-sm font-medium ${
                isActive ? "bg-blue-100 text-blue-700" : "text-gray-700"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink to="/admin/announcements" className="block px-6 py-3 text-gray-700">
            Announcements
          </NavLink>

          <NavLink to="/admin/events" className="block px-6 py-3 text-gray-700">
            Events
          </NavLink>

          <NavLink to="/admin/groups" className="block px-6 py-3 text-gray-700">
            Groups / Departments
          </NavLink>

          <NavLink to="/admin/media" className="block px-6 py-3 text-gray-700">
            Media Library
          </NavLink>

          <NavLink to="/admin/members" className="block px-6 py-3 text-gray-700">
            Members
          </NavLink>

          <NavLink to="/admin/attendance" className="block px-6 py-3 text-gray-700">
            Attendance
          </NavLink>

          <NavLink to="/admin/resources/hymns" className="block px-6 py-3 text-gray-700">
            Resource Center
          </NavLink>

          <NavLink to="/admin/testimonies" className="block px-6 py-3 text-gray-700">
            Testimonies
          </NavLink>

          <NavLink to="/admin/prayer-requests" className="block px-6 py-3 text-gray-700">
            Prayer Requests
          </NavLink>

          <NavLink to="/admin/donations" className="block px-6 py-3 text-gray-700">
            Donations
          </NavLink>

          <button
            onClick={handleLogout}
            className="block w-full text-left px-6 py-3 text-red-600 font-semibold mt-4"
          >
            Logout
          </button>
        </nav>
      </div>

      {/* Page Content */}
      <div className="flex-1 flex flex-col">

        {/* Top Bar */}
        <header className="bg-white shadow-md p-4 flex items-center justify-between md:hidden">
          <button
            className="text-blue-700 font-bold"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰ Menu
          </button>

          <h2 className="text-lg font-semibold text-blue-700">Admin Panel</h2>
        </header>

        {/* Main Admin Content */}
        <main className="p-6 overflow-y-auto flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
