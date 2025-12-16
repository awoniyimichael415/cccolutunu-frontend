import React, { useEffect, useState } from "react";
import axios from "../../../utils/axiosInstance";

export default function BirthdaysPanel(){
  const [list,setList] = useState([]);
  const [loading,setLoading] = useState(true);

  const load=async()=>{
    try{
      const r = await axios.get("/members/birthdays/upcoming");
      setList(r.data);
    }catch(e){}
    setLoading(false);
  };

  useEffect(()=>{ load() },[]);

  return(
    <div className="space-y-4">
      <h3 className="font-semibold">Upcoming Birthdays</h3>
      {loading ? "Loading..." :
        list.map(b=>(
          <div key={b._id} className="bg-white p-4 rounded-md shadow-soft">
            <div className="font-semibold">{b.fullName}</div>
            <div className="text-sm text-gray-600">{new Date(b.dob).toDateString()}</div>
          </div>
        ))
      }
    </div>
  );
}
