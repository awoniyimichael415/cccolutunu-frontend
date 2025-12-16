import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";

const GROUPS = [
  "member",
  "youth",
  "choir",
  "usher",
  "prayer",
  "side_men",
  "side_women",
  "good_women",
  "teacher",
  "media",
  "protocol"
];

export default function Profile() {
  const [user, setUser] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    phone: "",
    gender: "",
    birthday: "",
    address: "",
    groups: []
  });

  useEffect(() => {
    axios.get("/users/me").then((res) => {
      setUser(res.data);
      setForm({
        phone: res.data.phone || "",
        gender: res.data.gender || "",
        birthday: res.data.birthday?.slice(0, 10) || "",
        address: res.data.address || "",
        groups: res.data.groups || []
      });
    });
  }, []);

  const toggleGroup = (g) => {
    setForm((prev) => ({
      ...prev,
      groups: prev.groups.includes(g)
        ? prev.groups.filter((x) => x !== g)
        : [...prev.groups, g]
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await axios.put("/users/me", form);
      setUser(res.data);
      alert("Profile updated successfully");
    } catch {
      alert("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return <div className="py-20 text-center text-gray-500">Loading…</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">

      {/* BASIC INFO */}
      <div className="bg-white p-6 rounded-xl2 shadow-soft">
        <h2 className="text-xl font-bold text-celestial-700">{user.fullName}</h2>
        <p className="text-gray-600">{user.email}</p>

        <div className="mt-2 text-sm text-gray-500">
          Groups:
          {user.groups?.length ? (
            <span className="ml-2 text-celestial-700 font-medium">
              {user.groups.join(", ")}
            </span>
          ) : (
            <span className="ml-2 italic">Not yet selected</span>
          )}
        </div>
      </div>

      {/* PROFILE FORM */}
      <form
        onSubmit={submit}
        className="bg-white p-6 rounded-xl2 shadow-soft space-y-4"
      >
        <h3 className="font-semibold text-lg">Membership Information</h3>

        <input
          className="input input-bordered w-full"
          placeholder="Your phone number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <select
          className="select select-bordered w-full"
          value={form.gender}
          onChange={(e) => setForm({ ...form, gender: e.target.value })}
        >
          <option value="">Select gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <input
          type="date"
          className="input input-bordered w-full"
          value={form.birthday}
          onChange={(e) => setForm({ ...form, birthday: e.target.value })}
        />

        <textarea
          className="textarea textarea-bordered w-full"
          placeholder="Your home address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />

        {/* GROUP SELECTION */}
        <div>
          <label className="block font-medium text-gray-700 mb-2">
            Church Groups / Ministries
          </label>

          <div className="grid grid-cols-2 gap-2">
            {GROUPS.map((g) => (
              <label key={g} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.groups.includes(g)}
                  onChange={() => toggleGroup(g)}
                />
                {g.replace(/_/g, " ").toUpperCase()}
              </label>
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-2">
            Select all ministries you belong to. Admins may also update this.
          </p>
        </div>

        <button disabled={saving} className="btn btn-primary w-full">
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </div>
  );
}
