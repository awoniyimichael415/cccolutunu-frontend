// src/components/admin/AdminTopbar.jsx

import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";

export default function AdminTopbar({ onBurger, onLogout }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Load user info
  useEffect(() => {
    const storedUser = localStorage.getItem("ccc_user");
    const storedToken = localStorage.getItem("ccc_token");

    if (!storedUser || !storedToken) {
      navigate("/login");
      return;
    }

    try {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);

      if (parsed.role !== "admin") {
        navigate("/login");
      }
    } catch {
      navigate("/login");
    }
  }, []);

  return (
    <header className="bg-white/70 backdrop-blur sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Menu + Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={onBurger}
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-gray-100 lg:hidden"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <Link to="/admin" className="flex items-center gap-3">
              <img src="/logo.png" className="h-10 w-10 object-contain" />
              <div>
                <div className="text-sm font-bold text-celestial-700">CCC OLUTUNU</div>
                <div className="text-xs text-gray-500">Admin Console</div>
              </div>
            </Link>
          </div>

          {/* search */}
          <div className="hidden md:block flex-1 px-4">
            <input
              type="search"
              className="input input-bordered w-full rounded-xl2 pl-10"
              placeholder="Search..."
            />
          </div>

          {/* user */}
          <Menu as="div" className="relative inline-block text-left">
            <Menu.Button className="inline-flex items-center gap-3 px-3 py-1 rounded-xl2 hover:bg-gray-100">
              <div className="h-8 w-8 rounded-full bg-celestial-100 flex items-center justify-center font-semibold">
                {user?.fullName?.[0]?.toUpperCase() || "A"}
              </div>
              <div className="hidden md:block">
                <div className="text-sm font-medium">{user?.fullName}</div>
                <div className="text-xs text-gray-500">{user?.email}</div>
              </div>
            </Menu.Button>

            <Transition
              enter="transition ease-out duration-150"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
            >
              <Menu.Items className="origin-top-right absolute right-0 mt-2 w-44 rounded-md bg-white shadow-md z-50">
                <Menu.Item>
                  <Link to="/admin" className="block px-4 py-2 text-sm hover:bg-gray-100">
                    Dashboard
                  </Link>
                </Menu.Item>
                <Menu.Item>
                  <button
                    onClick={onLogout}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </Menu.Item>
              </Menu.Items>
            </Transition>
          </Menu>

        </div>
      </div>
    </header>
  );
}
