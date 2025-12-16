// src/pages/GroupDetail.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function GroupDetail() {
  const { id } = useParams();
  const [group, setGroup] = useState(null);
  const [joining, setJoining] = useState(false);
  const [joined, setJoined] = useState(false);

  const load = async () => {
    try {
      const res = await axios.get(`/groups/${id}`);
      setGroup(res.data);
    } catch (err) {
      console.error(err);
      setGroup(null);
    }
  };

  const joinGroup = async () => {
    setJoining(true);
    try {
      await axios.post(`/groups/${id}/join`);
      setJoined(true);
    } catch (err) {
      alert("Unable to join group.");
    }
    setJoining(false);
  };

  useEffect(() => {
    load();
  }, [id]);

  if (!group) return <div className="p-6">Group not found</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">

      {/* BANNER */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-xl2 overflow-hidden shadow-soft"
      >
        {group.bannerUrl ? (
          <img
            src={group.bannerUrl}
            className="w-full h-60 object-cover"
            alt={group.name}
          />
        ) : (
          <div className="h-60 bg-celestial-100" />
        )}
      </motion.div>

      {/* CONTENT */}
      <div className="bg-white p-6 rounded-xl2 shadow-soft space-y-4">

        <h1 className="text-2xl font-bold text-celestial-700">{group.name}</h1>

        <p className="text-gray-700">{group.description}</p>

        <div className="text-sm text-gray-600">
          <strong>Leaders:</strong>{" "}
          {group.leaders?.length ? group.leaders.join(", ") : "Not listed"}
        </div>

        {group.meetingTime && (
          <div className="text-sm text-gray-600">
            <strong>Meeting Time:</strong> {group.meetingTime}
          </div>
        )}

        <div className="text-sm text-gray-600">
          <strong>Members:</strong> {group.memberCount || 0}
        </div>

        {/* JOIN BUTTON */}
        {joined ? (
          <div className="p-3 text-green-700 bg-green-100 rounded-md">
            Request submitted! The group admin will approve you.
          </div>
        ) : (
          <button
            onClick={joinGroup}
            disabled={joining}
            className="px-4 py-2 bg-celestial-500 text-white rounded-md shadow"
          >
            {joining ? "Joining..." : "Join Group"}
          </button>
        )}

        <div>
          <Link to="/groups" className="text-sm text-gray-500">← Back to Groups</Link>
        </div>

      </div>
    </div>
  );
}
