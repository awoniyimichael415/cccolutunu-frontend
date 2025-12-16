// src/pages/admin/AdminLayout.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminTopbar from "../../components/admin/AdminTopbar";

export default function AdminLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("ccc_user"));
      setUser(storedUser);
    } catch {}
  }, []);

  const logout = () => {
    localStorage.removeItem("ccc_token");
    localStorage.removeItem("ccc_user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-celestial-50 to-white">
      {/* Topbar */}
      <AdminTopbar
        onBurger={() => setMobileOpen(true)}
        user={user}
        onLogout={logout}
      />

      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-12 gap-6 pt-6">
          <aside className="hidden lg:block col-span-3">
            <div className="sticky top-20">
              <AdminSidebar />
            </div>
          </aside>

          <main className="col-span-12 lg:col-span-9">
            <div className="space-y-6">
              {children}
            </div>
          </main>
        </div>
      </div>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 z-50 w-11/12 max-w-xs bg-white shadow-lg p-4 lg:hidden"
          >
            {/* Info */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm font-bold text-celestial-700">
                  {user?.fullName}
                </div>
                <div className="text-xs text-gray-500">{user?.email}</div>
              </div>

              <button
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center p-2 rounded-md hover:bg-gray-100"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            <div className="overflow-auto">
              <AdminSidebar onNavClick={() => setMobileOpen(false)} />
            </div>

            {/* Logout button */}
            <button
              onClick={logout}
              className="mt-6 w-full bg-red-500 text-white rounded-lg py-2 font-semibold"
            >
              Logout
            </button>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
