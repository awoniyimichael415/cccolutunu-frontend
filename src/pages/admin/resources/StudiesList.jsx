import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function StudiesList() {
  const [studies, setStudies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStudies = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/studies");
        setStudies(res.data);
      } catch (error) {
        console.error("Failed to load studies:", error);
      } finally {
        setLoading(false);
      }
    };

    loadStudies();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold text-blue-700">Bible Studies</h1>

        <Link
          to="/admin/resources/studies/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add New Study
        </Link>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : studies.length === 0 ? (
        <p className="text-gray-500">No Bible Studies added yet.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow rounded">
          <table className="w-full border">
            <thead className="bg-blue-50">
              <tr>
                <th className="p-3 border">Title</th>
                <th className="p-3 border">Category</th>
                <th className="p-3 border">Actions</th>
              </tr>
            </thead>

            <tbody>
              {studies.map((s) => (
                <tr key={s._id} className="text-center">
                  <td className="p-3 border">{s.title}</td>
                  <td className="p-3 border">{s.category || "—"}</td>
                  <td className="p-3 border">
                    <Link
                      to={`/admin/resources/studies/edit/${s._id}`}
                      className="text-blue-600 font-medium hover:underline"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
