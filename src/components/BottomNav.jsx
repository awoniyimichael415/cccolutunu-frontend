import React from "react";
import { Link, useLocation } from "react-router-dom";

const items = [
  { to: "/", label: "Home" },
  { to: "/announcements", label: "News" },
  { to: "/events", label: "Events" },
  { to: "/media", label: "Watch" },
  { to: "/give", label: "Give" }
];

export default function BottomNav(){
  const loc = useLocation();
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-11/12 bg-white rounded-xl2 shadow-soft py-2 flex justify-between px-3 md:hidden z-50">
      {items.map(i=>(
        <Link key={i.to} to={i.to} className={`flex-1 text-center py-2 rounded-md text-sm ${loc.pathname === i.to ? 'text-white bg-celestial-500' : 'text-gray-600'}`}>
          {i.label}
        </Link>
      ))}
    </nav>
  );
}
