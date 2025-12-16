import React from "react";
import { Link } from "react-router-dom";

export default function AdminResourceCenter() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-celestial-700">
        Resource Center Management
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <Link
          to="/admin/resources/hymns"
          className="p-4 bg-white rounded-xl2 shadow-soft hover:bg-celestial-50"
        >
          <h3 className="font-semibold text-lg">Hymns</h3>
          <p className="text-sm text-gray-600">Manage hymn library</p>
        </Link>

        <Link
          to="/admin/resources/covenant"
          className="p-4 bg-white rounded-xl2 shadow-soft hover:bg-celestial-50"
        >
          <h3 className="font-semibold text-lg">Covenant</h3>
          <p className="text-sm text-gray-600">Upload & manage covenant docs</p>
        </Link>

        <Link
          to="/admin/resources/studies"
          className="p-4 bg-white rounded-xl2 shadow-soft hover:bg-celestial-50"
        >
          <h3 className="font-semibold text-lg">Bible Studies</h3>
          <p className="text-sm text-gray-600">Manage studies & teachings</p>
        </Link>
      </div>
    </div>
  );
}
