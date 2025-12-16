import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../../../utils/axiosInstance";

export default function TestimonyReview() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [testimony, setTestimony] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTestimony = async () => {
    try {
      const res = await axios.get(`/api/testimonies/${id}`);
      setTestimony(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const updateStatus = async (status) => {
    try {
      await axios.patch(`/api/testimonies/${id}/status`, { status });
      alert(`Testimony ${status} successfully!`);
      navigate("/admin/testimonies");
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  useEffect(() => {
    fetchTestimony();
  }, []);

  if (loading) return <p className="p-6">Loading testimony...</p>;
  if (!testimony) return <p className="p-6">Testimony not found.</p>;

  return (
    <div className="p-6">
      <button
        onClick={() => navigate("/admin/testimonies")}
        className="mb-4 text-blue-700 underline"
      >
        ← Back
      </button>

      <div className="bg-white shadow p-6 rounded-lg border">
        <h2 className="text-2xl font-bold text-blue-700 mb-3">Review Testimony</h2>

        <p className="text-xl font-semibold">{testimony.name}</p>
        <p className="text-gray-600 mt-1">{testimony.email}</p>

        <div className="mt-4 p-3 bg-blue-50 rounded">
          <p className="text-gray-800 leading-relaxed">{testimony.message}</p>
        </div>

        <div className="mt-6 flex gap-4">
          <button
            onClick={() => updateStatus("approved")}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Approve
          </button>

          <button
            onClick={() => updateStatus("rejected")}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
