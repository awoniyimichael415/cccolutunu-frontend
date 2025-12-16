// src/pages/profile/ProfileInfo.jsx
import React, { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";
import { motion } from "framer-motion";

export default function ProfileInfo() {
  const [user, setUser] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const load = async () => {
    try {
      const res = await axios.get("/auth/me");
      setUser(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await axios.put("/members/update", user);
      setSaved(true);
    } catch (err) {
      alert("Update failed");
    }

    setSaving(false);
  };

  useEffect(() => {
    load();
  }, []);

  if (!user) return <div>Loading profile...</div>;

  return (
    <form onSubmit={save} className="space-y-4">
      {saved && (
        <div className="p-3 bg-green-100 text-green-700 rounded-md">
          Profile updated successfully!
        </div>
      )}

      <input
        type="text"
        className="input"
        placeholder="Full Name"
        value={user.name}
        onChange={(e) => setUser({ ...user, name: e.target.value })}
      />

      <input
        type="email"
        className="input"
        placeholder="Email"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
      />

      <input
        type="text"
        className="input"
        placeholder="Phone"
        value={user.phone}
        onChange={(e) => setUser({ ...user, phone: e.target.value })}
      />

      <button
        className="px-4 py-2 bg-celestial-500 text-white rounded-md"
        disabled={saving}
      >
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
