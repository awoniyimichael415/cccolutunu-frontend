import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function UploadMedia() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  const navigate = useNavigate();

  const upload = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", title);

      await axios.post("http://localhost:5000/api/media/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/admin/media");
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-bold text-blue-700 mb-6">Upload Media</h1>

      <form className="bg-white shadow p-6 rounded" onSubmit={upload}>
        <label className="block mb-3">
          Title
          <input
            className="w-full border p-2 rounded mt-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>

        <label className="block mb-3">
          Media File (Image / Video)
          <input
            type="file"
            className="w-full border p-2 rounded mt-1"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
        </label>

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Upload
        </button>
      </form>
    </div>
  );
}
