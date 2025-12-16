import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function AdminMembers(){
  const [items, setItems] = useState([]);
  const [page,setPage] = useState(1);

  const load = async () => {
    try {
      const r = await api.getMembers(`?page=${page}`);
      setItems(r.data.items || r.data);
    } catch(e){ console.error(e) }
  };
  useEffect(()=>{ load() },[page]);

  const exportCsv = async () => {
    try {
      const res = await api.exportMembersCsv();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement("a");
      a.href = url;
      a.download = "members.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e){ alert("Export failed") }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold">Members</h3>
        <div className="flex gap-2">
          <button onClick={exportCsv} className="btn btn-ghost">Export CSV</button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl2 shadow-soft grid gap-2">
        {items.map(item => (
          <div key={item.user._id} className="flex justify-between items-center">
            <div>
              <div className="font-semibold">{item.user.fullName}</div>
              <div className="text-xs text-gray-500">{item.user.email}</div>
            </div>
            <div className="text-sm text-gray-500">{item.profile?.membershipStatus || "unknown"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
