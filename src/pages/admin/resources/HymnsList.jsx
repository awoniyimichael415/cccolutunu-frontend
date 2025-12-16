import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function HymnsList() {
  const [hymns, setHymns] = useState([]);

  const loadHymns = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/hymns");
      setHymns(res.data);
    } catch (err) {
      console.error("Error loading hymns:", err);
    }
  };

  const deleteHymn = async (id) => {
    if (!window.confirm("Delete this hymn?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/hymns/${id}`);
      setHymns(hymns.filter((item) => item._id !== id));
    } catch (err) {
      console.error("Error deleting hymn:", err);
    }
  };

  useEffect(() => {
    loadHymns();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-blue-700">Hymns Library</h1>

        <Link
          to="/admin/resources/hymns/add"
          className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
        >
          Add New Hymn
        </Link>
      </div>

      <div className="bg-white shadow p-4 rounded">
        <table className="w-full border">
          <thead>
            <tr className="bg-blue-100">
              <th className="p-3 border">Title</th>
              <th className="p-3 border">Category</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {hymns.map((hymn) => (
              <tr key={hymn._id}>
                <td className="border p-3">{hymn.title}</td>
                <td className="border p-3">{hymn.category || "—"}</td>
                <td className="border p-3 flex gap-3">
                  <Link
                    to={`/admin/resources/hymns/edit/${hymn._id}`}
                    className="text-blue-600 underline"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteHymn(hymn._id)}
                    className="text-red-600 underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {hymns.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center p-4 text-gray-500">
                  No hymns found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
