import { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";

export default function DonationsList() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDonations = async () => {
    try {
      const res = await axios.get("/api/donations");
      setDonations(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load donations");
    } finally {
      setLoading(false);
    }
  };

  const deleteDonation = async (id) => {
    if (!confirm("Are you sure you want to delete this donation record?")) return;

    try {
      await axios.delete(`/api/donations/${id}`);
      alert("Donation deleted");
      fetchDonations();
    } catch (err) {
      console.error(err);
      alert("Failed to delete record");
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  if (loading) return <p className="p-6">Loading donations...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">Donations Records</h2>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-blue-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Method</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {donations.map((don) => (
              <tr key={don._id} className="border-b">
                <td className="p-3">{don.name}</td>
                <td className="p-3">{don.email}</td>
                <td className="p-3 font-semibold">₦{don.amount}</td>
                <td className="p-3 capitalize">{don.method}</td>
                <td className="p-3">
                  {new Date(don.createdAt).toLocaleString()}
                </td>
                <td className="p-3">
                  <button
                    onClick={() => deleteDonation(don._id)}
                    className="text-red-600 underline"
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
