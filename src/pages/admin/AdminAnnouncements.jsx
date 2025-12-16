import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { motion } from "framer-motion";

export default function AdminAnnouncements(){
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title:"", message:"", category:"General", pinned:false, published:true });
  const [editing, setEditing] = useState(null);

  const load = async () => {
    try {
      const r = await api.getAnnouncements();
      setItems(r.data);
    } catch (e){ console.error(e); alert("Failed to load announcements") }
  };

  useEffect(()=>{ load() },[]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if(editing){
        await api.updateAnnouncement(editing._id, form);
        setEditing(null);
      } else {
        await api.createAnnouncement(form);
      }
      setForm({ title:"", message:"", category:"General", pinned:false, published:true });
      await load();
    } catch (err){ console.error(err); alert(err.response?.data?.message || "Save failed") }
  };

  const del = async (id) => {
    if(!confirm("Delete announcement?")) return;
    try { await api.deleteAnnouncement(id); await load(); } catch(e){ alert("Delete failed") }
  };

  const startEdit = (a) => {
    setEditing(a);
    setForm({ title:a.title, message:a.message, category:a.category, pinned: a.pinned, published: a.published });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold">Manage Announcements</h3>

      <div className="bg-white p-4 rounded-xl2 shadow-soft">
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input required value={form.title} onChange={e=>setForm({...form, title:e.target.value})} placeholder="Title" className="input input-bordered col-span-2" />
          <select value={form.category} onChange={e=>setForm({...form, category:e.target.value})} className="input input-bordered">
            <option>General</option><option>Service</option><option>Urgent</option>
          </select>
          <textarea required value={form.message} onChange={e=>setForm({...form, message:e.target.value})} className="col-span-1 md:col-span-3 input input-bordered" placeholder="Message" rows="4" />
          <div className="flex gap-2 items-center">
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.pinned} onChange={e=>setForm({...form,pinned:e.target.checked})}/> Pin</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.published} onChange={e=>setForm({...form,published:e.target.checked})}/> Published</label>
          </div>
          <div className="md:col-span-3 flex gap-2 justify-end">
            {editing && <button type="button" onClick={()=>{ setEditing(null); setForm({ title:"", message:"", category:"General", pinned:false, published:true }) }} className="btn btn-ghost">Cancel</button>}
            <button type="submit" className="btn btn-primary">{editing ? "Update" : "Create"}</button>
          </div>
        </form>
      </div>

      <div className="grid gap-3">
        {items.map(a=>(
          <motion.div key={a._id} layout className="bg-white p-4 rounded-xl2 shadow-soft flex justify-between items-start">
            <div>
              <div className="font-semibold">{a.title}</div>
              <div className="text-xs text-gray-500">{new Date(a.createdAt).toLocaleString()}</div>
              <div className="mt-2 text-sm text-gray-700">{a.message}</div>
            </div>
            <div className="flex flex-col gap-2">
              <button onClick={()=>startEdit(a)} className="btn btn-ghost">Edit</button>
              <button onClick={()=>del(a._id)} className="btn btn-ghost">Delete</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
