// src/components/admin/AdminSidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/admin", label: "Overview", icon: "🏠" },
  { to: "/admin/announcements", label: "Announcements", icon: "📢" },
  { to: "/admin/events", label: "Events", icon: "📅" },
  { to: "/admin/gallery", label: "Gallery", icon: "🖼️" },
  { to: "/admin/livestream", label: "Livestream", icon: "🎥" },
  { to: "/admin/testimonies", label: "Testimonies", icon: "🙏" },
  { to: "/admin/prayer", label: "Prayer Requests", icon: "🕊️" },
  { to: "/admin/groups", label: "Groups", icon: "👥" },
  { to: "/admin/members", label: "Members", icon: "🧑‍🤝‍🧑" },
  { to: "/admin/donations", label: "Donations", icon: "💝" },
  { to: "/admin/resources", label: "Resource Center", icon: "📚" },
  { to: "/admin/users", label: "Users", icon: "🧑" },
  { to: "/admin/settings", label: "Settings", icon: "⚙️" },
];

export default function AdminSidebar({ onNavClick }) {
  return (
    <div className="bg-white p-4 rounded-xl2 shadow-soft">
      <div className="flex items-center gap-3 mb-4">
        <img src="/logo.png" alt="logo" className="h-10 w-10 object-contain" />
        <div>
          <div className="text-sm font-bold text-celestial-700">
            CCC OLUTUNU
          </div>
          <div className="text-xs text-gray-500">Admin Console</div>
        </div>
      </div>

      <nav className="flex flex-col gap-2">
        {items.map((i) => (
          <NavLink
            key={i.to}
            to={i.to}
            onClick={onNavClick}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md ${
                isActive
                  ? "bg-celestial-500 text-white"
                  : "hover:bg-gray-50 text-gray-700"
              }`
            }
          >
            <span className="text-lg">{i.icon}</span>
            <span className="text-sm">{i.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
