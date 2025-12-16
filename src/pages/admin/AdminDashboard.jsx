import React, { useEffect, useState, useContext } from "react";
import api from "../../services/api";
import { AuthContext } from "../../contexts/AuthContext";

export default function AdminDashboard(){
  const { user } = useContext(AuthContext);

  const [counts, setCounts] = useState({
    announcements: 0,
    events: 0,
    members: 0,
  });

  useEffect(()=>{

    // Only call admin endpoints if user.role === "admin"
    if(!user || user.role !== "admin") return;

    (async ()=>{
      try {
        const [ann, ev, mem] = await Promise.all([
          api.getAnnouncements(),
          api.getEvents(),
          api.getUsers(),     // now using correct api function
        ]);

        setCounts({
          announcements: ann.data.length,
          events: ev.data.length,
          members: mem.data.length,
        });

      } catch (e){
        console.error("AdminDashboard load error:", e);
      }
    })();

  },[user]);

  return (
    <div>
      <h2 className="text-xl font-bold">Admin Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="bg-white p-4 rounded-xl2 shadow-soft">
          <div className="text-sm text-gray-500">Announcements</div>
          <div className="text-2xl font-bold">{counts.announcements}</div>
        </div>

        <div className="bg-white p-4 rounded-xl2 shadow-soft">
          <div className="text-sm text-gray-500">Events</div>
          <div className="text-2xl font-bold">{counts.events}</div>
        </div>

        <div className="bg-white p-4 rounded-xl2 shadow-soft">
          <div className="text-sm text-gray-500">Members (Users)</div>
          <div className="text-2xl font-bold">{counts.members}</div>
        </div>
      </div>
    </div>
  );
}
