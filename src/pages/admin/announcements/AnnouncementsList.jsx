import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function AnnouncementsList() {
  const [announcements, setAnnouncements] = useState([]);

  const loadAnnouncements = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/announcements");
      setAnnouncements(res.data);
    } catch (error) {
      console.error("Error loading announcements:", error);
    }
  };

  const deleteAnnouncement = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/announcements/${id}`);
      loadAnnouncements();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  useEffect(() => {
    loadAnnouncements();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-blue-700">Announcements</h1>
        <Link
          to="/admin/announcements/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + New Announcement
        </Link>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th className="py-3">Title</th>
              <th className="py-3">Date</th>
              <th className="py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {announcements.map((a) => (
              <tr key={a._id} className="border-b">
                <td className="py-3">{a.title}</td>
                <td>{new Date(a.createdAt).toLocaleDateString()}</td>
                <td>
                  <Link
                    to={`/admin/announcements/edit/${a._id}`}
                    className="text-blue-600 mr-4"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteAnnouncement(a._id)}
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
