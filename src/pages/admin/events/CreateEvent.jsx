import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateEvent() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const createEvent = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/events", {
        title,
        date,
        description,
      });

      navigate("/admin/events");
    } catch (err) {
      console.error("Create error:", err);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-blue-700 mb-6">Create Event</h1>

      <form className="bg-white shadow p-6 rounded" onSubmit={createEvent}>
        <label className="block mb-3">
          Event Title
          <input
            className="w-full border p-2 rounded mt-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>

        <label className="block mb-3">
          Date
          <input
            type="date"
            className="w-full border p-2 rounded mt-1"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </label>

        <label className="block mb-3">
          Description
          <textarea
            className="w-full border p-2 rounded mt-1"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Save Event
        </button>
      </form>
    </div>
  );
}
