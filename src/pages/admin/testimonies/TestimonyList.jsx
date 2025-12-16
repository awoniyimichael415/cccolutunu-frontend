import { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { Link } from "react-router-dom";

export default function TestimonyList() {
  const [testimonies, setTestimonies] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTestimonies = async () => {
    try {
      const res = await axios.get("/api/testimonies/admin");
      setTestimonies(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonies();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-700 mb-6">Testimonies</h1>

      {loading ? (
        <p>Loading testimonies...</p>
      ) : testimonies.length === 0 ? (
        <p>No testimonies submitted yet.</p>
      ) : (
        <div className="bg-white shadow rounded-lg p-4 border">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-50">
                <th className="border p-2 text-left">Name</th>
                <th className="border p-2 text-left">Message</th>
                <th className="border p-2 text-center">Status</th>
                <th className="border p-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {testimonies.map((t) => (
                <tr key={t._id}>
                  <td className="border p-2">{t.name}</td>
                  <td className="border p-2 truncate">{t.message}</td>
                  <td className="border p-2 text-center">
                    {t.status === "approved" ? (
                      <span className="text-green-600 font-semibold">
                        Approved
                      </span>
                    ) : t.status === "rejected" ? (
                      <span className="text-red-600 font-semibold">
                        Rejected
                      </span>
                    ) : (
                      <span className="text-yellow-600 font-semibold">
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="border p-2 text-center">
                    <Link
                      to={`/admin/testimonies/${t._id}`}
                      className="text-blue-600 underline"
                    >
                      Review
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
