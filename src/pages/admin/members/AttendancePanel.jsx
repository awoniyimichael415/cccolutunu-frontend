// src/pages/admin/members/AttendancePanel.jsx

import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";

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

export default function AttendancePanel() {
  const [group, setGroup] = useState("");
  const [date, setDate] = useState("");
  const [members, setMembers] = useState([]);
  const [present, setPresent] = useState([]);
  const [saving, setSaving] = useState(false);

  /* ===============================
     LOAD MEMBERS BY GROUP
  ================================ */
  useEffect(() => {
    if (!group) return;

    axios.get("/users").then((res) => {
      const filtered = res.data.filter((u) =>
        u.groups?.includes(group)
      );
      setMembers(filtered);
      setPresent([]);
    });
  }, [group]);

  /* ===============================
     TOGGLE MEMBER PRESENCE
  ================================ */
  const toggle = (id) => {
    setPresent((prev) =>
      prev.includes(id)
        ? prev.filter((m) => m !== id)
        : [...prev, id]
    );
  };

  /* ===============================
     SUBMIT ATTENDANCE
  ================================ */
  const submit = async () => {
    if (!group || !date) {
      alert("Please select group and date");
      return;
    }

    setSaving(true);
    try {
      await axios.post("/attendance", {
        group,
        date,
        presentMembers: present
      });

      alert("Attendance recorded");
      setPresent([]);
    } catch (err) {
      alert("Failed to save attendance");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <h3 className="text-xl font-bold text-celestial-700">
        Attendance Management
      </h3>

      {/* CONTROLS */}
      <div className="flex gap-4 flex-wrap">
        <select
          className="select select-bordered"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
        >
          <option value="">Select Group</option>
          {GROUPS.map((g) => (
            <option key={g} value={g}>
              {g.replace("_", " ").toUpperCase()}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="input input-bordered"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {/* MEMBERS LIST */}
      {group && (
        <div className="bg-white rounded-xl2 shadow-soft p-4 space-y-3">
          {members.length === 0 ? (
            <p className="text-gray-500">
              No members found in this group.
            </p>
          ) : (
            members.map((m) => (
              <label
                key={m._id}
                className="flex items-center gap-3 border-b py-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={present.includes(m._id)}
                  onChange={() => toggle(m._id)}
                />
                <span className="font-medium">{m.fullName}</span>
              </label>
            ))
          )}
        </div>
      )}

      {/* ACTION */}
      {group && members.length > 0 && (
        <button
          disabled={saving}
          onClick={submit}
          className="px-6 py-2 bg-celestial-500 text-white rounded-md"
        >
          {saving ? "Saving..." : "Save Attendance"}
        </button>
      )}
    </div>
  );
}
