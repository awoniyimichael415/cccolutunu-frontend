// src/pages/Livestream.jsx

import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Livestream() {
  const [stream, setStream] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      // IMPORTANT: frontend must call /livestream/current for correct data
      const res = await api.instance.get("/livestream/current");
      setStream(res.data);
    } catch (err) {
      console.error("Livestream load error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500 text-lg">
        Loading livestream…
      </div>
    );
  }

  if (!stream) {
    return (
      <div className="text-center py-20 text-gray-500 text-lg">
        No livestream available at the moment.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">

      <h1 className="text-2xl font-bold text-celestial-700">{stream.title}</h1>
      <p className="text-gray-600">{stream.description}</p>

      {/* Status badge */}
      <div className="flex items-center gap-2">
        {stream.status === "live" && (
          <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm">
            ● LIVE NOW
          </span>
        )}

        {stream.status === "scheduled" && (
          <span className="px-3 py-1 bg-yellow-500 text-white rounded-full text-sm">
            Scheduled: {stream.startAt ? new Date(stream.startAt).toLocaleString() : ""}
          </span>
        )}

        {stream.status === "offline" && (
          <span className="px-3 py-1 bg-gray-400 text-white rounded-full text-sm">
            Offline
          </span>
        )}
      </div>

      {/* Video Frame */}
      <div className="w-full aspect-video bg-black rounded-xl2 overflow-hidden shadow-soft">
        <iframe
          src={stream.streamUrl}
          className="w-full h-full"
          allowFullScreen
        />
      </div>
    </div>
  );
}
