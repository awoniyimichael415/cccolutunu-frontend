import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { motion } from "framer-motion";

export default function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    churchName: "",
    motto: "",
    about: "",
    address: "",
    phone: "",
    email: "",
    facebook: "",
    youtube: "",
    instagram: "",
    website: "",
    logoUrl: "",
    weeklyVerse: "", // ✅ NEW
    enableDonations: true,
    enableLivestream: true,
    enableTestimonies: true,
    enableResourceCenter: true,
  });

  const load = async () => {
    try {
      const res = await axios.get("/settings");
      if (res.data) setForm(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const uploadToCloudinary = async (file) => {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "ccc_olutunu_uploads");
    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dwrlwg1hf/image/upload",
      { method: "POST", body: data }
    );
    const json = await res.json();
    return json.secure_url;
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.put("/settings", form);
      alert("Settings updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to save settings");
    }
    setSaving(false);
  };

  if (loading) return <div className="text-gray-500">Loading settings...</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto p-6 bg-white rounded-xl2 shadow-soft space-y-6"
    >
      <h2 className="text-xl font-bold text-celestial-700">Church Settings</h2>

      <form onSubmit={save} className="space-y-6">
        {/* General */}
        <div className="space-y-3">
          <input
            className="input input-bordered w-full"
            placeholder="Church Name"
            value={form.churchName}
            onChange={(e) => setForm({ ...form, churchName: e.target.value })}
          />

          <input
            className="input input-bordered w-full"
            placeholder="Church Motto"
            value={form.motto}
            onChange={(e) => setForm({ ...form, motto: e.target.value })}
          />

          <textarea
            className="textarea textarea-bordered w-full"
            rows={4}
            placeholder="About Church"
            value={form.about}
            onChange={(e) => setForm({ ...form, about: e.target.value })}
          />
        </div>

        {/* ✅ Weekly Bible Verse */}
        <div className="space-y-2">
          <label className="font-medium text-gray-700">
            Weekly Bible Verse
          </label>
          <textarea
            className="textarea textarea-bordered w-full"
            rows={3}
            placeholder='Example: "The Lord is my shepherd; I shall not want." — Psalm 23:1'
            value={form.weeklyVerse || ""}
            onChange={(e) =>
              setForm({ ...form, weeklyVerse: e.target.value })
            }
          />
        </div>

        {/* Contact */}
        <div className="space-y-3">
          <input
            className="input input-bordered w-full"
            placeholder="Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />

          <input
            className="input input-bordered w-full"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <input
            className="input input-bordered w-full"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        {/* Socials */}
        <div className="space-y-3">
          <input
            className="input input-bordered w-full"
            placeholder="Facebook URL"
            value={form.facebook}
            onChange={(e) => setForm({ ...form, facebook: e.target.value })}
          />

          <input
            className="input input-bordered w-full"
            placeholder="YouTube URL"
            value={form.youtube}
            onChange={(e) => setForm({ ...form, youtube: e.target.value })}
          />

          <input
            className="input input-bordered w-full"
            placeholder="Instagram URL"
            value={form.instagram}
            onChange={(e) => setForm({ ...form, instagram: e.target.value })}
          />

          <input
            className="input input-bordered w-full"
            placeholder="Website URL"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>

        {/* Logo */}
        <div className="space-y-3">
          <label className="text-gray-700 font-medium">Church Logo</label>
          {form.logoUrl && (
            <img
              src={form.logoUrl}
              className="h-24 object-contain mb-2"
              alt="Logo"
            />
          )}

          <input
            type="file"
            accept="image/*"
            onChange={async (e) => {
              const file = e.target.files[0];
              const url = await uploadToCloudinary(file);
              setForm({ ...form, logoUrl: url });
            }}
          />
        </div>

        {/* Toggles */}
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.enableDonations}
              onChange={(e) =>
                setForm({ ...form, enableDonations: e.target.checked })
              }
            />
            Enable Donations
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.enableLivestream}
              onChange={(e) =>
                setForm({ ...form, enableLivestream: e.target.checked })
              }
            />
            Enable Livestream
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.enableTestimonies}
              onChange={(e) =>
                setForm({ ...form, enableTestimonies: e.target.checked })
              }
            />
            Enable Testimonies
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.enableResourceCenter}
              onChange={(e) =>
                setForm({ ...form, enableResourceCenter: e.target.checked })
              }
            />
            Enable Resource Center
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="btn btn-primary w-full"
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </motion.div>
  );
}
