// src/pages/admin/users/AdminUsers.jsx
import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const roles = ["admin", "editor", "moderator", "member"];

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(50);

  const load = async () => {
    setLoading(true);
    try {
      const res = await axios.get("/users");
      // backend might return { items, total } or plain array
      const data = Array.isArray(res.data) ? res.data : res.data.items || [];
      setUsers(data);
    } catch (err) {
      console.error("Failed to load users", err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = users.filter((u) => {
    const q = query.toLowerCase();
    if (!q) return true;
    return (
      (u.fullName || "").toLowerCase().includes(q) ||
      (u.email || "").toLowerCase().includes(q) ||
      (u.role || "").toLowerCase().includes(q)
    );
  });

  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  const toggleActive = async (u) => {
    const confirmMsg = u.active ? "Deactivate this user?" : "Activate this user?";
    if (!confirm(confirmMsg)) return;
    try {
      await axios.put(`/users/${u._id}`, { active: !u.active });
      load();
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };

  const remove = async (u) => {
    if (!confirm("Delete this user permanently?")) return;
    try {
      await axios.delete(`/users/${u._id}`);
      load();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-celestial-700">User Management</h2>
          <div className="text-sm text-gray-500">Manage roles, activate/deactivate and edit user profiles.</div>
        </div>

        <div className="flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Search by name, email or role"
            className="input input-bordered"
          />
          <button onClick={load} className="px-3 py-2 bg-white border rounded-md">Refresh</button>
          <Link to="/admin/users/add" className="px-3 py-2 bg-celestial-500 text-white rounded-md">Add User</Link>
        </div>
      </div>

      {loading ? (
        <div className="text-gray-500">Loading users...</div>
      ) : filtered.length === 0 ? (
        <div className="text-gray-500">No users found.</div>
      ) : (
        <div className="grid gap-3">
          {paged.map((u) => (
            <motion.div key={u._id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-3 rounded-xl2 shadow-soft flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-celestial-50 flex items-center justify-center text-celestial-700 font-semibold">
                  {u.fullName ? u.fullName.slice(0,1).toUpperCase() : "U"}
                </div>
                <div>
                  <div className="font-medium">{u.fullName || "—"}</div>
                  <div className="text-xs text-gray-500">{u.email || "—"}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-sm">
                  <div className="text-xs text-gray-500">Role</div>
                  <div className="font-medium">{u.role || "member"}</div>
                </div>

                <div className="flex items-center gap-2">
                  <Link to={`/admin/users/edit/${u._id}`} className="px-3 py-1 bg-white border rounded-md text-sm">Edit</Link>
                  <button onClick={() => toggleActive(u)} className={`px-3 py-1 rounded-md text-sm ${u.active ? "bg-red-100 text-red-600" : "bg-green-100 text-green-700"}`}>
                    {u.active ? "Deactivate" : "Activate"}
                  </button>
                  <button onClick={() => remove(u)} className="px-3 py-1 bg-red-100 text-red-600 rounded-md text-sm">Delete</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">Showing { (page-1)*pageSize + 1 } - { Math.min(page*pageSize, filtered.length) } of {filtered.length}</div>
        <div className="flex items-center gap-2">
          <button disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))} className="px-3 py-1 bg-white border rounded-md">Prev</button>
          <button disabled={page*pageSize >= filtered.length} onClick={()=>setPage(p=>p+1)} className="px-3 py-1 bg-white border rounded-md">Next</button>
        </div>
      </div>
    </div>
  );
}
