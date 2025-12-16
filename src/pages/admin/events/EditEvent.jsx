import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const load = async () => {
      const res = await axios.get(`http://localhost:5000/api/events/${id}`);
      setTitle(res.data.title);
      setDate(res.data.date.split("T")[0]);
      setDescription(res.data.description);
    };
    load();
  }, [id]);

  const updateEvent = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:5000/api/events/${id}`, {
        title,
        date,
        description,
      });

      navigate("/admin/events");
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-blue-700 mb-6">Edit Event</h1>

      <form className="bg-white shadow p-6 rounded" onSubmit={updateEvent}>
        <label className="block mb-3">
          Title
          <input
            className="w-full border p-2 rounded mt-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label className="block mb-3">
          Date
          <input
            type="date"
            className="w-full border p-2 rounded mt-1"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>

        <label className="block mb-3">
          Description
          <textarea
            rows={4}
            className="w-full border p-2 rounded mt-1"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </label>

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Update
        </button>
      </form>
    </div>
  );
}
