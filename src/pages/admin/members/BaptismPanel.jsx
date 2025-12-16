import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";

export default function BaptismPanel() {
  const [records,setRecords] = useState([]);
  const [loading,setLoading] = useState(true);

  const load=async()=>{
    try{
      const r = await axios.get("/members/baptism");
      setRecords(r.data);
    }catch(e){}
    setLoading(false);
  };

  useEffect(()=>{ load() },[]);

  return(
    <div className="space-y-4">
      <h3 className="font-semibold">Baptism Records</h3>
      {loading ? "Loading..." :
        records.map(r=>(
          <div key={r._id} className="bg-white p-4 rounded-md shadow-soft">
            <div className="font-semibold">{r.fullName}</div>
            <div className="text-sm text-gray-600">
              Baptized on: {new Date(r.baptismDate).toDateString()}
            </div>
          </div>
        ))
      }
    </div>
  );
}
