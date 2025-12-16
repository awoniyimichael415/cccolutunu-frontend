import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { motion, AnimatePresence } from "framer-motion";
import AdminMemberForm from "./AdminMemberForm";

export default function AdminMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const loadMembers = async () => {
    try {
      const res = await axios.get("/users");
      setMembers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Load members failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembers();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (user) => {
    setEditing(user);
    setModalOpen(true);
  };

  const removeUser = async (id) => {
    if (!confirm("Delete this member?")) return;
    try {
      await axios.delete(`/users/${id}`);
      loadMembers();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const filtered = members.filter((m) => {
    const q = search.toLowerCase();
    return (
      m.fullName?.toLowerCase().includes(q) ||
      m.email?.toLowerCase().includes(q) ||
      m.phone?.includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-celestial-700">
          Church Members
        </h2>

        <button
          onClick={openCreate}
          className="px-4 py-2 bg-celestial-500 text-white rounded-xl2 shadow-soft"
        >
          + Add Member
        </button>
      </div>

      {/* SEARCH */}
      <input
        placeholder="Search by name, email or phone..."
        className="input input-bordered w-full max-w-md"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LIST */}
      {loading ? (
        <div className="text-gray-500">Loading members...</div>
      ) : filtered.length === 0 ? (
        <div className="text-gray-500">No members found.</div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((m) => (
            <motion.div
              key={m._id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-4 rounded-xl2 shadow-soft flex justify-between"
            >
              {/* INFO */}
              <div>
                <div className="font-semibold text-lg">{m.fullName}</div>
                <div className="text-sm text-gray-600">{m.email}</div>
                <div className="text-sm text-gray-600">{m.phone || "—"}</div>

                <div className="text-xs text-gray-500 mt-1">
                  Groups:{" "}
                  {m.groups?.length
                    ? m.groups.join(", ")
                    : "None"}
                </div>

                <div className="text-xs mt-1">
                  {m.isLeader && (
                    <span className="text-blue-600 mr-2">Leader</span>
                  )}
                  {m.isShepherd && (
                    <span className="text-green-600">Shepherd</span>
                  )}
                </div>
              </div>

              {/* ACTIONS */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => openEdit(m)}
                  className="px-3 py-1 bg-celestial-100 text-celestial-700 rounded-md"
                >
                  Edit
                </button>

                <button
                  onClick={() => removeUser(m._id)}
                  className="px-3 py-1 bg-red-100 text-red-600 rounded-md"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <AdminMemberForm
            editing={editing}
            close={() => setModalOpen(false)}
            refresh={loadMembers}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
