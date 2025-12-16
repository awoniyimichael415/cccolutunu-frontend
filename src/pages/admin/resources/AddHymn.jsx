import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddHymn() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    lyrics: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/hymns", formData);
      alert("Hymn added successfully!");
      navigate("/admin/resources/hymns");
    } catch (err) {
      console.error("Error adding hymn:", err);
      alert("Failed to add hymn");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow p-6 rounded">
      <h1 className="text-xl font-bold text-blue-700 mb-4">Add New Hymn</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className="block font-medium mb-1">Title</label>
          <input
            type="text"
            name="title"
            className="w-full p-2 border rounded"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block font-medium mb-1">Category (Optional)</label>
          <input
            type="text"
            name="category"
            className="w-full p-2 border rounded"
            value={formData.category}
            onChange={handleChange}
          />
        </div>

        {/* Lyrics */}
        <div>
          <label className="block font-medium mb-1">Lyrics</label>
          <textarea
            name="lyrics"
            className="w-full p-2 border rounded h-40"
            value={formData.lyrics}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-blue-700 text-white px-5 py-2 rounded hover:bg-blue-800"
        >
          Save Hymn
        </button>
      </form>
    </div>
  );
}
