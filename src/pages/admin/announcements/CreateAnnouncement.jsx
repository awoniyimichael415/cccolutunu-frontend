import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateAnnouncement() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const submitForm = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/announcements", {
        title,
        message,
      });

      navigate("/admin/announcements");
    } catch (error) {
      console.error("Create error:", error);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-blue-700 mb-6">
        Create Announcement
      </h1>

      <form className="bg-white shadow p-6 rounded-lg" onSubmit={submitForm}>
        <label className="block mb-3">
          Title
          <input
            className="w-full p-2 border rounded mt-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>

        <label className="block mb-3">
          Message
          <textarea
            className="w-full p-2 border rounded mt-1"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
        </label>

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Save
        </button>
      </form>
    </div>
  );
}
