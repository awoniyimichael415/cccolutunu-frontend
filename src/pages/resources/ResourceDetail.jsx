// src/pages/resources/ResourceDetail.jsx
import React, { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";
import { useParams, Link } from "react-router-dom";

export default function ResourceDetail() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);

  useEffect(() => {
    axios.get(`/resources/${id}`)
      .then((res) => setResource(res.data))
      .catch((e) => console.error(e));
  }, [id]);

  if (!resource) return <div className="p-4">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">

      <Link to="/resources" className="text-sm text-gray-500">
        ← Back to Resources
      </Link>

      <h1 className="text-3xl font-bold text-celestial-700">{resource.title}</h1>

      <div className="text-gray-700 whitespace-pre-line">
        {resource.content || "No content found."}
      </div>

      {resource.url && (
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-celestial-500 text-white rounded-md"
        >
          Download / View Document
        </a>
      )}

    </div>
  );
}
