import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { motion } from "framer-motion";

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
  "protocol",
  "leader",
  "shepherd"
];

export default function AdminGroups() {
  const [users, setUsers] = useState([]);
  const [activeGroup, setActiveGroup] = useState("member");
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    try {
      const res = await axios.get("/users");
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const toggleGroup = async (user, group) => {
    const hasGroup = user.groups?.includes(group);

    const updatedGroups = hasGroup
      ? user.groups.filter((g) => g !== group)
      : [...(user.groups || []), group];

    try {
      await axios.put(`/users/${user._id}`, {
        groups: updatedGroups,
        isLeader: updatedGroups.includes("leader"),
        isShepherd: updatedGroups.includes("shepherd")
      });

      loadUsers();
    } catch (err) {
      alert("Failed to update group");
    }
  };

  const membersInGroup = users.filter((u) =>
    u.groups?.includes(activeGroup)
  );

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-celestial-700">
        Group / Ministry Management
      </h2>

      {/* GROUP TABS */}
      <div className="flex flex-wrap gap-2">
        {GROUPS.map((g) => (
          <button
            key={g}
            onClick={() => setActiveGroup(g)}
            className={`px-3 py-1 rounded-md text-sm ${
              activeGroup === g
                ? "bg-celestial-500 text-white"
                : "bg-white border"
            }`}
          >
            {g.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* MEMBERS */}
      {loading ? (
        <div className="text-gray-500">Loading members...</div>
      ) : membersInGroup.length === 0 ? (
        <div className="text-gray-500">
          No members in this group.
        </div>
      ) : (
        <div className="grid gap-4">
          {membersInGroup.map((u) => (
            <motion.div
              key={u._id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-4 rounded-xl2 shadow-soft flex justify-between"
            >
              <div>
                <div className="font-semibold">{u.fullName}</div>
                <div className="text-sm text-gray-600">{u.email}</div>

                <div className="text-xs mt-1 text-gray-500">
                  Groups: {u.groups?.join(", ") || "None"}
                </div>

                <div className="text-xs mt-1">
                  {u.isLeader && (
                    <span className="text-blue-600 mr-2">Leader</span>
                  )}
                  {u.isShepherd && (
                    <span className="text-green-600">Shepherd</span>
                  )}
                </div>
              </div>

              <button
                onClick={() => toggleGroup(u, activeGroup)}
                className={`px-3 py-1 rounded-md text-sm ${
                  u.groups?.includes(activeGroup)
                    ? "bg-red-100 text-red-600"
                    : "bg-celestial-100 text-celestial-700"
                }`}
              >
                {u.groups?.includes(activeGroup)
                  ? "Remove"
                  : "Add"}
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
