// src/pages/profile/BirthdayList.jsx
import React, { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";

export default function BirthdayList() {
  const [birthdays, setBirthdays] = useState([]);

  const load = async () => {
    try {
      const res = await axios.get("/members/birthdays");
      setBirthdays(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!birthdays.length) return <div>No upcoming birthdays.</div>;

  return (
    <div className="space-y-2">
      {birthdays.map((b, i) => (
        <div key={i} className="border p-3 rounded-md">
          <div className="font-semibold">{b.name}</div>
          <div className="text-sm text-gray-500">{b.birthDate}</div>
        </div>
      ))}
    </div>
  );
}
