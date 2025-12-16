import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function MembersList() {
  const [members, setMembers] = useState([]);

  const loadMembers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/members");
      setMembers(res.data);
    } catch (error) {
      console.error("Error loading members", error);
    }
  };

  const deleteMember = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?"))
      return;

    try {
      await axios.delete(`http://localhost:5000/api/members/${id}`);
      loadMembers();
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  useEffect(() => {
    loadMembers();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-blue-700">Members</h1>

        <Link
          to="/admin/members/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Member
        </Link>
      </div>

      <div className="overflow-x-auto bg-white shadow rounded">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-100 border-b">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {members.map((m) => (
              <tr key={m._id} className="border-b hover:bg-gray-50">
                <td className="p-3">{m.fullName}</td>
                <td className="p-3">{m.phone}</td>
                <td className="p-3">{m.baptized ? "Baptized" : "Not Baptized"}</td>
                <td className="p-3 flex gap-3">
                  <Link
                    to={`/admin/members/${m._id}`}
                    className="text-blue-600"
                  >
                    View
                  </Link>
                  <button
                    onClick={() => deleteMember(m._id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {members.length === 0 && (
              <tr>
                <td className="p-6 text-center text-gray-500" colSpan="4">
                  No members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
