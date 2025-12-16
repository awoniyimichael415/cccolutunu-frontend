import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function MediaList() {
  const [media, setMedia] = useState([]);

  const loadMedia = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/media");
      setMedia(res.data);
    } catch (err) {
      console.error("Error loading media:", err);
    }
  };

  const deleteMedia = async (id) => {
    if (!window.confirm("Delete this media file?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/media/${id}`);
      loadMedia();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-blue-700">Media Library</h1>

        <Link
          to="/admin/media/upload"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Upload Media
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {media.map((file) => (
          <div key={file._id} className="bg-white shadow rounded p-3">
            <img
              src={file.url}
              alt={file.title}
              className="w-full h-40 object-cover rounded"
            />

            <p className="font-semibold mt-3">{file.title}</p>

            <button
              onClick={() => deleteMedia(file._id)}
              className="mt-3 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
