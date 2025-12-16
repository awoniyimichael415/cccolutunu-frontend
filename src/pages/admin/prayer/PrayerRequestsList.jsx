import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../../../utils/axiosInstance";

export default function PrayerRequestsList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const res = await axios.get("/api/prayer-requests");
      setRequests(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load prayer requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (loading) return <p className="p-6">Loading prayer requests...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">Prayer Requests</h2>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((req) => (
              <tr key={req._id} className="border-b">
                <td className="p-3">{req.name}</td>
                <td className="p-3">{req.email}</td>
                <td className="p-3 capitalize">{req.status}</td>
                <td className="p-3">{new Date(req.createdAt).toLocaleString()}</td>
                <td className="p-3">
                  <Link
                    to={`/admin/prayer/${req._id}`}
                    className="text-blue-600 underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
