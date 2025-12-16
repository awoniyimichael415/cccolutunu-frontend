import { useState, useEffect } from "react";
import axios from "axios";

export default function AttendanceSessions() {
  const [sessions, setSessions] = useState([]);

  const loadSessions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/attendance/sessions");
      setSessions(res.data);
    } catch (err) {
      console.error("Error loading sessions:", err);
    }
  };

  useEffect(() => {
    loadSessions();
  }, []);

  return (
    <div>
      <h1 className="text-xl font-bold text-blue-700 mb-6">
        Attendance Sessions
      </h1>

      <div className="bg-white shadow rounded p-4">
        {sessions.map((s) => (
          <div key={s._id} className="border-b py-3">
            <strong>{s.title}</strong> — {new Date(s.date).toLocaleString()}
          </div>
        ))}

        {sessions.length === 0 && (
          <p className="text-gray-500 text-center py-4">
            No attendance sessions yet.
          </p>
        )}
      </div>
    </div>
  );
}
