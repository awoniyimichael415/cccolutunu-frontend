import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateGroup() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Department");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const saveGroup = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/groups", {
        name,
        category,
        description,
      });

      navigate("/admin/groups");
    } catch (err) {
      console.error("Create group error:", err);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-blue-700 mb-6">Create New Group</h1>

      <form className="bg-white shadow p-6 rounded" onSubmit={saveGroup}>
        <label className="block mb-3">
          Group Name
          <input
            className="w-full border p-2 rounded mt-1"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label className="block mb-3">
          Category
          <select
            className="w-full border p-2 rounded mt-1"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Department</option>
            <option>Prayer Group</option>
            <option>Choir</option>
            <option>Youth</option>
            <option>Children Ministry</option>
          </select>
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
          Save Group
        </button>
      </form>
    </div>
  );
}
