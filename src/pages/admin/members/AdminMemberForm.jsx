// src/pages/admin/members/AdminMemberForm.jsx

import React, { useState } from "react";
import axios from "../../../utils/axiosInstance";
import { motion } from "framer-motion";

/**
 * Church ministry groups (matches backend User.groups enum)
 */
const GROUPS = [
  "member",
  "youth",
  "choir",
  "usher",
  "prayer",
  "side_men",
  "side_women",
  "good_women",
  "teacher",
  "media",
  "protocol"
];

export default function AdminMemberForm({ close, editing, refresh }) {
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    fullName: editing?.fullName || "",
    email: editing?.email || "",
    phone: editing?.phone || "",
    gender: editing?.gender || "",
    birthday: editing?.birthday
      ? editing.birthday.substring(0, 10)
      : "",

    groups: editing?.groups || [],
    isLeader: editing?.isLeader || false,
    isShepherd: editing?.isShepherd || false
  });

  const toggleGroup = (group) => {
    setForm((prev) => ({
      ...prev,
      groups: prev.groups.includes(group)
        ? prev.groups.filter((g) => g !== group)
        : [...prev.groups, group]
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editing) {
        await axios.put(`/members/${editing._id}`, form);
      } else {
        await axios.post("/members", form);
      }

      refresh();
      close();
    } catch (err) {
      console.error("Save member failed:", err);
      alert("Failed to save member");
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
    >
      <motion.form
        initial={{ scale: 0.95, y: 10 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 10 }}
        onSubmit={submit}
        className="bg-white w-full max-w-xl rounded-xl2 shadow-soft p-6 space-y-4"
      >
        <h3 className="text-lg font-bold text-celestial-700">
          {editing ? "Edit Member" : "Add New Member"}
        </h3>

        {/* FULL NAME */}
        <input
          required
          placeholder="Full Name"
          className="input input-bordered w-full"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          className="input input-bordered w-full"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        {/* PHONE */}
        <input
          placeholder="Phone"
          className="input input-bordered w-full"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        {/* GENDER */}
        <select
          className="select select-bordered w-full"
          value={form.gender}
          onChange={(e) => setForm({ ...form, gender: e.target.value })}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        {/* BIRTHDAY */}
        <input
          type="date"
          className="input input-bordered w-full"
          value={form.birthday}
          onChange={(e) => setForm({ ...form, birthday: e.target.value })}
        />

        {/* GROUPS */}
        <div>
          <label className="block text-sm text-gray-600 mb-2">
            Church Groups / Ministries
          </label>

          <div className="grid grid-cols-2 gap-2">
            {GROUPS.map((g) => (
              <label
                key={g}
                className="flex items-center gap-2 text-sm"
              >
                <input
                  type="checkbox"
                  checked={form.groups.includes(g)}
                  onChange={() => toggleGroup(g)}
                />
                {g.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
              </label>
            ))}
          </div>
        </div>

        {/* LEADERSHIP FLAGS */}
        <div className="flex gap-6 pt-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.isLeader}
              onChange={(e) =>
                setForm({ ...form, isLeader: e.target.checked })
              }
            />
            Group Leader
          </label>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.isShepherd}
              onChange={(e) =>
                setForm({ ...form, isShepherd: e.target.checked })
              }
            />
            Shepherd / Prayer Team
          </label>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-2 pt-4">
          <button
            type="button"
            onClick={close}
            className="px-4 py-2 border rounded-md"
          >
            Cancel
          </button>

          <button
            disabled={saving}
            type="submit"
            className="px-4 py-2 bg-celestial-500 text-white rounded-md"
          >
            {saving ? "Saving..." : "Save Member"}
          </button>
        </div>
      </motion.form>
    </motion.div>
  );
}
