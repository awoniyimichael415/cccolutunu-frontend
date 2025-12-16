import React, { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";
import { motion } from "framer-motion";

export default function AdminGroups() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadGroups = async () => {
    try {
      const res = await axios.get("/groups");
      setGroups(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load groups:", err);
      setGroups([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGroups();
  }, []);

  if (loading) {
    return <div className="text-gray-500">Loading groups…</div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-celestial-700">
        Group Management
      </h2>

      {groups.length === 0 ? (
        <div className="text-gray-500">No groups found.</div>
      ) : (
        groups.map((group) => (
          <motion.div
            key={group._id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-5 rounded-xl2 shadow-soft space-y-3"
          >
            {/* HEADER */}
            <div className="flex justify-between items-center">
              <div>
                <div className="font-semibold text-lg">{group.name}</div>
                <div className="text-sm text-gray-500">
                  {group.description}
                </div>
              </div>

              {group.leader && (
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                  Leader: {group.leader.fullName}
                </span>
              )}
            </div>

            {/* MEMBERS */}
            <div className="border-t pt-3 space-y-2">
              <div className="text-sm font-medium text-gray-700">
                Members ({group.members?.length || 0})
              </div>

              {group.members && group.members.length > 0 ? (
                group.members.map((m) => (
                  <div
                    key={m._id}
                    className="flex justify-between items-center text-sm bg-gray-50 px-3 py-2 rounded"
                  >
                    <span>{m.fullName}</span>
                    <span className="text-xs text-gray-500">
                      {m.role}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-sm text-gray-400">
                  No members assigned yet.
                </div>
              )}
            </div>
          </motion.div>
        ))
      )}
    </div>
  );
}
