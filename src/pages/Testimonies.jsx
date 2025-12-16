// src/pages/Testimonies.jsx
import React, { useEffect, useState } from "react";
import axios from "../utils/axiosInstance";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";

// --------------------------------------
// CLOUDINARY DIRECT UPLOAD FUNCTION
// --------------------------------------
async function uploadToCloudinary(file) {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("upload_preset", "unsigned_preset"); // CHANGE THIS
  // You MUST replace with your real unsigned preset name

  const CLOUD_NAME = "YOUR_CLOUD_NAME"; // CHANGE THIS

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
    {
      method: "POST",
      body: fd,
    }
  );

  if (!res.ok) throw new Error("Cloudinary upload failed");

  return res.json();
}

export default function Testimonies() {
  const navigate = useNavigate();

  const [testimonies, setTestimonies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [limit] = useState(12);
  const [total, setTotal] = useState(0);

  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "General",
    externalUrl: ""
  });
  const [file, setFile] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState("");

  const isAuthenticated = () => {
    try {
      return Boolean(localStorage.getItem("ccc_token"));
    } catch {
      return false;
    }
  };

  const load = async (p = 1) => {
    setLoading(true);
    try {
      const res = await axios.get(`/testimonies?page=${p}&limit=${limit}`);

      if (Array.isArray(res.data)) {
        setTestimonies(res.data);
        setTotal(res.data.length);
      } else if (res.data.items) {
        setTestimonies(res.data.items);
        setTotal(res.data.total || 0);
      } else {
        setTestimonies(res.data || []);
        setTotal((res.data && res.data.length) || 0);
      }
    } catch (err) {
      console.error("Testimonies load failed", err);
      setTestimonies([]);
      setTotal(0);
    }
    setLoading(false);
  };

  useEffect(() => {
    load(page);
  }, [page]);

  // ---------------------------------------------------
  // FIXED SUBMIT TESTIMONY (Cloudinary upload)
  // ---------------------------------------------------
  const submitTestimony = async (e) => {
    e.preventDefault();

    if (!isAuthenticated()) {
      if (window.confirm("You must be logged in to submit a testimony. Go to login?")) {
        navigate("/login");
      }
      return;
    }

    if (!form.title.trim() || !form.content.trim()) {
      alert("Title and content are required.");
      return;
    }

    setSubmitting(true);
    setSubmittedMsg("");

    try {
      let fileUrl = null;
      let mediaType = "none";

      // ------------------------------------
      // 1. Upload file to Cloudinary if exists
      // ------------------------------------
      if (file) {
        const upload = await uploadToCloudinary(file);
        fileUrl = upload.secure_url;

        if (file.type.startsWith("video")) mediaType = "video";
        else if (file.type.startsWith("image")) mediaType = "image";
        else if (file.type.startsWith("audio")) mediaType = "audio";
        else mediaType = "file";
      }

      // ------------------------------------
      // 2. Submit testimony to backend
      // ------------------------------------
      await axios.post("/testimonies", {
        title: form.title,
        content: form.content,
        category: form.category,
        externalUrl: form.externalUrl || null,
        fileUrl,
        mediaType,
      });

      setSubmittedMsg("Your testimony has been submitted and is awaiting admin approval.");
      setForm({ title: "", content: "", category: "General", externalUrl: "" });
      setFile(null);

      setPage(1);
      load(1);
    } catch (err) {
      console.error("Submission failed:", err.response?.data || err);
      alert(err.response?.data?.message || "Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const renderMeta = (t) => {
    const author = t.createdBy?.fullName || t.author || "Anonymous";
    const date = t.publishedAt || t.createdAt;
    const d = date ? new Date(date).toDateString() : "";
    return `${author}${d ? " • " + d : ""}`;
  };

  const totalPages = Math.max(1, Math.ceil((total || testimonies.length) / limit));

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-10">

      {/* HEADER */}
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-celestial-700">Testimonies</h1>
        <p className="text-gray-600 mt-1">Read & share what God has done.</p>
      </div>

      {/* SUBMIT FORM */}
      <section className="bg-white rounded-xl2 p-6 shadow-soft">
        <h2 className="text-xl font-semibold text-celestial-700 mb-4">Share Your Testimony</h2>

        {submittedMsg && (
          <div className="p-3 mb-4 bg-green-100 text-green-700 rounded-md">
            {submittedMsg}
          </div>
        )}

        <form onSubmit={submitTestimony} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input
              required
              type="text"
              placeholder="Testimony Title"
              className="input"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            <select
              className="input"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>General</option>
              <option>Healing</option>
              <option>Breakthrough</option>
              <option>Deliverance</option>
            </select>
          </div>

          <textarea
            required
            rows="5"
            placeholder="Write your testimony..."
            className="input"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />

          <input
            type="url"
            placeholder="Optional: media URL (YouTube, Facebook, etc.)"
            className="input"
            value={form.externalUrl}
            onChange={(e) => setForm({ ...form, externalUrl: e.target.value })}
          />

          <div>
            <label className="block text-gray-600">Optional: Upload file (video/image)</label>
            <input
              type="file"
              accept="video/*,image/*,audio/*"
              onChange={(e) => setFile(e.target.files[0] || null)}
            />
            {file && <div className="text-sm text-gray-500 mt-1">Selected: {file.name}</div>}
          </div>

          {!isAuthenticated() && (
            <div className="p-3 bg-yellow-50 text-yellow-800 rounded-md">
              You must <Link to="/login" className="underline">log in</Link> to submit a testimony.
            </div>
          )}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting || !isAuthenticated()}
              className="px-4 py-2 bg-celestial-500 text-white rounded-md shadow"
            >
              {submitting ? "Submitting..." : "Submit Testimony"}
            </button>

            <button
              type="button"
              onClick={() => {
                setForm({ title: "", content: "", category: "General", externalUrl: "" });
                setFile(null);
              }}
              className="px-4 py-2 bg-gray-100 rounded-md"
            >
              Reset
            </button>
          </div>
        </form>
      </section>

      {/* FEED */}
      <section>
        <h2 className="text-xl font-semibold text-celestial-700 mb-3">Approved Testimonies</h2>

        {loading ? (
          <div className="text-gray-500">Loading...</div>
        ) : testimonies.length === 0 ? (
          <div className="text-gray-500">No testimonies yet.</div>
        ) : (
          <div className="space-y-6">
            {testimonies.map((t) => (
              <motion.div
                key={t._id || t.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-xl2 shadow-soft"
              >
                <div className="font-semibold text-lg text-celestial-700">{t.title}</div>
                <div className="text-sm text-gray-500 mb-2">{renderMeta(t)}</div>

                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {t.content || t.text}
                </p>

                {/* external url */}
                {t.externalUrl && (
                  <div className="mt-3">
                    <a href={t.externalUrl} target="_blank" rel="noreferrer" className="text-celestial-600 underline">
                      View attached media
                    </a>
                  </div>
                )}

                {/* file media */}
                {t.fileUrl && (
                  <div className="mt-3">
                    {t.mediaType === "image" ? (
                      <img src={t.fileUrl} alt={t.title} className="w-full max-h-64 object-cover rounded-md" />
                    ) : t.mediaType === "video" ? (
                      <video controls className="w-full max-h-64 rounded-md">
                        <source src={t.fileUrl} />
                      </video>
                    ) : t.mediaType === "audio" ? (
                      <audio controls src={t.fileUrl} className="w-full" />
                    ) : (
                      <a href={t.fileUrl} target="_blank" rel="noreferrer" className="underline text-celestial-600">
                        Open attached file
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1 bg-gray-100 rounded-md"
            >
              Prev
            </button>
            <div className="text-sm text-gray-600">Page {page} of {totalPages}</div>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1 bg-gray-100 rounded-md"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
