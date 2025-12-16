// src/pages/profile/BaptismRecord.jsx
import React, { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";

export default function BaptismRecord() {
  const [record, setRecord] = useState(null);

  const load = async () => {
    try {
      const res = await axios.get("/members/baptism");
      setRecord(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!record) return <div>No baptism record found.</div>;

  return (
    <div className="space-y-3">
      <div><strong>Date:</strong> {record.date}</div>
      <div><strong>Minister:</strong> {record.minister}</div>
      <div><strong>Location:</strong> {record.location}</div>
      <div><strong>Certificate #:</strong> {record.certificateNumber}</div>
    </div>
  );
}
