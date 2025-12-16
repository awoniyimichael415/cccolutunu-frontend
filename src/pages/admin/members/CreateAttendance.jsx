import { useEffect, useState } from "react";
import axios from "axios";

export default function CreateAttendance() {
  const [members, setMembers] = useState([]);
  const [checkedMembers, setCheckedMembers] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  // Load members
  const loadMembers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/members");
      setMembers(res.data);
    } catch (error) {
      console.error("Error loading members", error);
    }
  };

  // Handle checkboxes
  const toggleCheck = (id) => {
    setCheckedMembers((prev) =>
      prev.includes(id)
        ? prev.filter((m) => m !== id)
        : [...prev, id]
    );
  };

  // Create attendance session
  const submitAttendance = async () => {
    if (!title || !date) {
      alert("Title & Date are required");
      return;
    }

    try {
      // Create session
      const sessionRes = await axios.post(
        "http://localhost:5000/api/attendance/create",
        { title, date }
      );

      const sessionId = sessionRes.data._id;

      // Mark attendance
      await axios.post("http://localhost:5000/api/attendance/mark", {
        sessionId,
        members: checkedMembers
      });

      alert("Attendance saved successfully!");
      setCheckedMembers([]);
      setTitle("");
      setDate("");

    } catch (error) {
      console.error("Error submitting attendance", error);
      alert("Failed to save attendance");
    }
  };

  useEffect(() => {
    loadMembers();
  }, []);

  return (
    <div>
      <h1 className="text-xl font-bold text-blue-700 mb-6">
        Create Attendance Session
      </h1>

      <div className="bg-white shadow rounded p-6 mb-6">
        <label className="block font-bold">Session Title</label>
        <input
          type="text"
          className="border p-3 w-full rounded mb-4"
          placeholder="e.g Sunday Service, Youth Fellowship"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="block font-bold">Date & Time</label>
        <input
          type="datetime-local"
          className="border p-3 w-full rounded mb-4"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="bg-white shadow rounded p-6">
        <h2 className="text-lg font-bold text-blue-600 mb-4">Mark Attendance</h2>

        <div className="max-h-96 overflow-y-auto border p-4 rounded">
          {members.map((member) => (
            <label
              key={member._id}
              className="flex items-center gap-3 py-2 border-b"
            >
              <input
                type="checkbox"
                checked={checkedMembers.includes(member._id)}
                onChange={() => toggleCheck(member._id)}
              />
              <span>{member.fullName}</span>
            </label>
          ))}

          {members.length === 0 && (
            <p className="text-gray-500 text-center py-4">
              No members found.
            </p>
          )}
        </div>

        <button
          onClick={submitAttendance}
          className="mt-6 bg-blue-700 text-white px-6 py-3 rounded hover:bg-blue-800"
        >
          Save Attendance
        </button>
      </div>
    </div>
  );
}
