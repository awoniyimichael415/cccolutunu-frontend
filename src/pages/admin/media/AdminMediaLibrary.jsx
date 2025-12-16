// src/pages/admin/media/AdminMediaLibrary.jsx
import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminMediaLibrary() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    type: "image", // image, video, audio
    file: null,
    title: "",
  });

  const fetchMedia = async () => {
    try {
      const res = await axios.get("/media");
      setMedia(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching media:", err);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const openUploadModal = () => {
    setForm({ type: "image", file: null, title: "" });
    setModalOpen(true);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append("type", form.type);
      fd.append("title", form.title);
      fd.append("file", form.file);

      await axios.post("/media", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setModalOpen(false);
      fetchMedia();
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  const deleteMedia = async (id) => {
    if (!window.confirm("Delete this media item?")) return;

    try {
      await axios.delete(`/media/${id}`);
      fetchMedia();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const renderMediaPreview = (item) => {
    if (item.type === "image") {
      return (
        <img
          src={item.url}
          alt={item.title}
          className="w-full h-40 object-cover rounded-lg"
        />
      );
    }

    if (item.type === "video") {
      return (
        <video
          controls
          className="w-full h-40 bg-black rounded-lg object-cover"
        >
          <source src={item.url} />
        </video>
      );
    }

    if (item.type === "audio") {
      return (
        <div className="p-4 bg-gray-100 rounded-lg">
          <audio controls className="w-full">
            <source src={item.url} />
          </audio>
          <div className="text-sm text-center mt-2">{item.title}</div>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-celestial-700">
          Media Library
        </h1>

        <button
          onClick={openUploadModal}
          className="px-4 py-2 bg-celestial-500 text-white rounded-xl2 shadow-soft hover:bg-celestial-600"
        >
          + Upload Media
        </button>
      </div>

      {/* MEDIA GRID */}
      <div>
        {loading ? (
          <div className="text-gray-500">Loading...</div>
        ) : media.length === 0 ? (
          <div className="text-gray-500">No media uploaded yet.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {media.map((item) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-white shadow-soft rounded-xl2"
              >
                {renderMediaPreview(item)}

                <h3 className="mt-2 font-medium">{item.title}</h3>
                <p className="text-xs text-gray-500 capitalize">
                  {item.type}
                </p>

                <button
                  onClick={() => deleteMedia(item._id)}
                  className="mt-3 w-full px-3 py-2 bg-red-100 text-red-600 rounded-md hover:bg-red-200"
                >
                  Delete
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* UPLOAD MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-white w-11/12 max-w-md p-6 rounded-xl2 shadow-xl"
            >
              <h2 className="text-lg font-bold text-celestial-700 mb-4">
                Upload Media
              </h2>

              <form onSubmit={handleUpload} className="space-y-4">
                
                {/* Title */}
                <div>
                  <label className="text-sm font-medium">Title</label>
                  <input
                    type="text"
                    required
                    className="input input-bordered w-full mt-1"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                  />
                </div>

                {/* Media Type */}
                <div>
                  <label className="text-sm font-medium">Media Type</label>
                  <select
                    className="select select-bordered w-full mt-1"
                    value={form.type}
                    onChange={(e) =>
                      setForm({ ...form, type: e.target.value })
                    }
                  >
                    <option value="image">Image</option>
                    <option value="video">Video</option>
                    <option value="audio">Audio</option>
                  </select>
                </div>

                {/* File Input */}
                <div>
                  <label className="text-sm font-medium">Choose File</label>
                  <input
                    required
                    type="file"
                    accept={
                      form.type === "image"
                        ? "image/*"
                        : form.type === "video"
                        ? "video/*"
                        : "audio/*"
                    }
                    className="file-input file-input-bordered w-full mt-1"
                    onChange={(e) =>
                      setForm({ ...form, file: e.target.files[0] })
                    }
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 bg-gray-100 rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-celestial-500 text-white rounded-md hover:bg-celestial-600"
                  >
                    Upload
                  </button>
                </div>
              </form>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
