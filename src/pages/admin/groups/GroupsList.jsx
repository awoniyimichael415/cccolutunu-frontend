import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function GroupsList() {
  const [groups, setGroups] = useState([]);

  const loadGroups = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/groups");
      setGroups(res.data);
    } catch (err) {
      console.error("Error loading groups:", err);
    }
  };

  const deleteGroup = async (id) => {
    if (!window.confirm("Delete this group?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/groups/${id}`);
      loadGroups();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  useEffect(() => {
    loadGroups();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-blue-700">Church Groups & Departments</h1>

        <Link
          to="/admin/groups/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Create Group
        </Link>
      </div>

      <div className="bg-white shadow p-6 rounded">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2">Name</th>
              <th className="py-2">Category</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {groups.map((g) => (
              <tr key={g._id} className="border-b">
                <td className="py-2">{g.name}</td>
                <td>{g.category}</td>

                <td>
                  <Link
                    to={`/admin/groups/edit/${g._id}`}
                    className="text-blue-600 mr-4"
                  >
                    Edit
                  </Link>

                  <Link
                    to={`/admin/groups/${g._id}/members`}
                    className="text-green-600 mr-4"
                  >
                    Members
                  </Link>

                  <button
                    onClick={() => deleteGroup(g._id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
