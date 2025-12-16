import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddStudy() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "",
    content: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:5000/api/studies", form);
      navigate("/admin/resources/studies");
    } catch (error) {
      console.error("Failed to create study:", error);
      alert("Error creating study");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-blue-700">
        Add New Bible Study
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded p-6 space-y-5 border"
      >
        {/* Title */}
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block mb-1 font-medium">Category (optional)</label>
          <input
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            placeholder="e.g. Bible Study, Teaching, Doctrine"
          />
        </div>

        {/* Content */}
        <div>
          <label className="block mb-1 font-medium">Content</label>
          <textarea
            name="content"
            rows="10"
            required
            value={form.content}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            placeholder="Write full Bible Study content here..."
          ></textarea>
        </div>

        {/* Submit */}
        <button
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Add Study"}
        </button>
      </form>
    </div>
  );
}
