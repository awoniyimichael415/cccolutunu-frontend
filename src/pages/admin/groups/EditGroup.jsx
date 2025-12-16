import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditGroup() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Department");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const load = async () => {
      const res = await axios.get(`http://localhost:5000/api/groups/${id}`);
      setName(res.data.name);
      setCategory(res.data.category);
      setDescription(res.data.description);
    };
    load();
  }, [id]);

  const updateGroup = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:5000/api/groups/${id}`, {
        name,
        category,
        description,
      });

      navigate("/admin/groups");
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-blue-700 mb-6">Edit Group</h1>

      <form className="bg-white shadow p-6 rounded" onSubmit={updateGroup}>
        <label className="block mb-3">
          Group Name
          <input
            className="w-full border p-2 rounded mt-1"
            value={name}
            onChange={(e) => setName(e.target.value)}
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
          ></textarea>
        </label>

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Update
        </button>
      </form>
    </div>
  );
}
