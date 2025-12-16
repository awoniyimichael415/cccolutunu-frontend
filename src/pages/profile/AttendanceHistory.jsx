// src/pages/profile/AttendanceHistory.jsx
import React, { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";

export default function AttendanceHistory() {
  const [records, setRecords] = useState([]);

  const load = async () => {
    try {
      const res = await axios.get("/attendance/mine");
      setRecords(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!records.length) return <div>No attendance history.</div>;

  return (
    <div className="space-y-2">
      {records.map((r, i) => (
        <div key={i} className="border p-3 rounded-md">
          <div>{r.serviceName}</div>
          <div className="text-sm text-gray-500">
            {new Date(r.date).toDateString()}
          </div>
        </div>
      ))}
    </div>
  );
}
