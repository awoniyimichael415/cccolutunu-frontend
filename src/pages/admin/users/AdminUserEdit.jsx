// src/pages/admin/users/AdminUserEdit.jsx
import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { useParams, useNavigate } from "react-router-dom";

const possibleRoles = ["admin", "editor", "moderator", "member"];

export default function AdminUserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const res = await axios.get(`/users/${id}`);
      setUser(res.data);
    } catch (err) {
      console.error("Load user failed", err);
      alert("Failed to load user");
    }
  };

  useEffect(() => { load(); }, [id]);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Try specialized role endpoint first (some backends have this)
      try {
        await axios.post(`/users/${id}/role`, { role: user.role });
      } catch (err) {
        // fallback to PUT on user if role endpoint not available
        await axios.put(`/users/${id}`, user);
      }
      alert("Saved");
      navigate("/admin/users");
    } catch (err) {
      console.error("Save failed", err);
      alert("Save failed");
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <div className="text-gray-500">Loading user...</div>;

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-xl2 shadow-soft">
      <h2 className="text-xl font-bold text-celestial-700 mb-4">Edit User</h2>

      <form onSubmit={save} className="space-y-3">
        <label className="text-sm">Full name</label>
        <input value={user.fullName || ""} onChange={e => setUser({...user, fullName: e.target.value})} className="input input-bordered w-full" />

        <label className="text-sm">Email</label>
        <input value={user.email || ""} onChange={e => setUser({...user, email: e.target.value})} className="input input-bordered w-full" />

        <label className="text-sm">Phone</label>
        <input value={user.phone || ""} onChange={e => setUser({...user, phone: e.target.value})} className="input input-bordered w-full" />

        <label className="text-sm">Role</label>
        <select value={user.role || "member"} onChange={e => setUser({...user, role: e.target.value})} className="input input-bordered w-full">
          {possibleRoles.map(r => <option key={r} value={r}>{r}</option>)}
        </select>

        <label className="flex items-center gap-2"><input type="checkbox" checked={user.active !== false} onChange={e => setUser({...user, active: e.target.checked})} /> Active</label>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => navigate("/admin/users")} className="btn btn-ghost">Cancel</button>
          <button type="submit" disabled={saving} className="btn btn-primary">{saving ? "Saving..." : "Save"}</button>
        </div>
      </form>
    </div>
  );
}
