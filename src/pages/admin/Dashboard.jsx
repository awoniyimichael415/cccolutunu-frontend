import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalMembers: 0,
    totalEvents: 0,
    totalDonations: 0,
    totalAnnouncements: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/stats");
        setStats(res.data);
      } catch (err) {
        console.error("Error loading dashboard stats:", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="animate-fadeIn">
      <h1 className="text-2xl font-bold text-blue-700 mb-6">
        Welcome to CCC Olutunu Admin Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-600 text-sm">Total Members</h2>
          <p className="text-3xl font-bold text-blue-700 mt-1">
            {stats.totalMembers}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-600 text-sm">Total Events</h2>
          <p className="text-3xl font-bold text-blue-700 mt-1">
            {stats.totalEvents}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-600 text-sm">Donations Received</h2>
          <p className="text-3xl font-bold text-blue-700 mt-1">
            ₦{stats.totalDonations.toLocaleString()}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-600 text-sm">Announcements</h2>
          <p className="text-3xl font-bold text-blue-700 mt-1">
            {stats.totalAnnouncements}
          </p>
        </div>
      </div>

      {/* Notice */}
      <div className="mt-10 bg-blue-50 border-l-4 border-blue-600 p-5 rounded-md shadow">
        <h3 className="font-bold text-blue-700">CCC OLUTUNU CATHEDRAL</h3>
        <p className="text-gray-700">
          Manage church activities, media, departments, events, and membership from one dashboard.
        </p>
      </div>
    </div>
  );
}
