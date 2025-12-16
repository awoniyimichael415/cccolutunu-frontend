import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function MemberProfile() {
  const { id } = useParams();
  const [member, setMember] = useState(null);

  const loadMember = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/members/${id}`);
      setMember(res.data);
    } catch (error) {
      console.error("Error loading member profile", error);
    }
  };

  useEffect(() => {
    loadMember();
  }, []);

  if (!member) return <p>Loading...</p>;

  return (
    <div className="bg-white p-6 shadow rounded">
      <h1 className="text-2xl font-bold text-blue-700 mb-4">
        {member.fullName}
      </h1>

      <p><strong>Phone:</strong> {member.phone}</p>
      <p><strong>Email:</strong> {member.email || "N/A"}</p>
      <p><strong>Birthday:</strong> {member.birthday || "N/A"}</p>
      <p><strong>Baptized:</strong> {member.baptized ? "Yes" : "No"}</p>

      <hr className="my-4" />

      <h2 className="text-lg font-bold text-blue-600 mb-2">Attendance Stats</h2>
      <p><strong>Total Attendance:</strong> {member.totalAttendance}</p>
    </div>
  );
}
