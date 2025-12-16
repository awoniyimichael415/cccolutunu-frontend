import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function GroupMembers() {
  const { id } = useParams();

  const [group, setGroup] = useState(null);
  const [members, setMembers] = useState([]);

  const [email, setEmail] = useState(""); // Add member form

  const loadMembers = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/groups/${id}/members`);
      setGroup(res.data.group);
      setMembers(res.data.members);
    } catch (err) {
      console.error("Members load error:", err);
    }
  };

  const addMember = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`http://localhost:5000/api/groups/${id}/add-member`, {
        email,
      });

      setEmail("");
      loadMembers();
    } catch (err) {
      console.error("Add member error:", err);
    }
  };

  useEffect(() => {
    loadMembers();
  }, [id]);

  if (!group) return <p>Loading group...</p>;

  return (
    <div>
      <h1 className="text-xl font-bold text-blue-700 mb-6">
        {group.name} Members
      </h1>

      {/* Add Member Form */}
      <form
        className="bg-white shadow p-4 rounded mb-6 flex gap-3"
        onSubmit={addMember}
      >
        <input
          className="border p-2 rounded flex-1"
          placeholder="Member Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Add
        </button>
      </form>

      {/* Members List */}
      <div className="bg-white shadow p-6 rounded">
        {members.length === 0 ? (
          <p>No members in this group yet.</p>
        ) : (
          <ul className="space-y-2">
            {members.map((m) => (
              <li key={m._id} className="border p-3 rounded">
                <strong>{m.name}</strong>
                <br />
                {m.email}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
