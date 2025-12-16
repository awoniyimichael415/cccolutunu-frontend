import { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";

export default function DonationStats() {
  const [stats, setStats] = useState({
    totalAmount: 0,
    totalDonations: 0,
    donors: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await axios.get("/api/donations");
      const donations = res.data;

      const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0);
      const totalDonations = donations.length;

      // unique donor count by email
      const donors = new Set(donations.map((d) => d.email)).size;

      setStats({ totalAmount, totalDonations, donors });
    } catch (err) {
      console.error(err);
      alert("Failed to load donation stats");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) return <p className="p-6">Loading donation statistics...</p>;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-blue-700">Donation Summary</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white shadow p-6 rounded-lg border">
          <p className="text-gray-600">Total Amount</p>
          <h3 className="text-3xl font-bold text-blue-700">₦{stats.totalAmount}</h3>
        </div>

        <div className="bg-white shadow p-6 rounded-lg border">
          <p className="text-gray-600">Total Donations</p>
          <h3 className="text-3xl font-bold text-blue-700">
            {stats.totalDonations}
          </h3>
        </div>

        <div className="bg-white shadow p-6 rounded-lg border">
          <p className="text-gray-600">Unique Donors</p>
          <h3 className="text-3xl font-bold text-blue-700">{stats.donors}</h3>
        </div>
      </div>
    </div>
  );
}
