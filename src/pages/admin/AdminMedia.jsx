import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function AdminMedia(){
  const [items, setItems] = useState([]);
  const [file, setFile] = useState(null);
  const [form, setForm] = useState({ title:"", description:"", category:"sermon", mediaType:"video", speaker:"" });

  const load = async ()=> {
    try { const r = await api.getMedia(); setItems(r.data.items || r.data); } catch(e){ console.error(e) }
  };
  useEffect(()=>{ load() },[]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("description", form.description);
      fd.append("category", form.category);
      fd.append("mediaType", form.mediaType);
      fd.append("speaker", form.speaker);
      if(file) fd.append("file", file);
      await api.createMedia(fd);
      setForm({ title:"", description:"", category:"sermon", mediaType:"video", speaker:"" });
      setFile(null);
      await load();
    } catch (err){ console.error(err); alert("Upload failed") }
  };

  const approve = async (id) => { try { await api.approveMedia(id); await load(); } catch(e){ alert("Approve failed") } };
  const del = async (id) => { if(!confirm("Delete media?")) return; await api.deleteMedia(id); await load(); };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold">Media Library (Admin)</h3>
      <div className="bg-white p-4 rounded-xl2 shadow-soft">
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title" className="input input-bordered col-span-2"/>
          <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="input input-bordered">
            <option value="sermon">Sermon</option>
            <option value="choir">Choir</option>
            <option value="image">Image</option>
            <option value="audio">Audio</option>
          </select>
          <input value={form.speaker} placeholder="Speaker" onChange={e=>setForm({...form,speaker:e.target.value})} className="input input-bordered"/>
          <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="md:col-span-3 input input-bordered" placeholder="Description"/>
          <input type="file" onChange={e=>setFile(e.target.files[0])} className="md:col-span-3" />
          <div className="md:col-span-3 flex justify-end gap-2"><button type="submit" className="btn btn-primary">Upload</button></div>
        </form>
      </div>

      <div className="grid gap-3">
        {items.map(m => (
          <div key={m._id} className="bg-white p-3 rounded-xl2 shadow-soft flex justify-between items-start">
            <div>
              <div className="font-semibold">{m.title}</div>
              <div className="text-xs text-gray-500">{m.category} — {m.mediaType}</div>
              <div className="text-sm text-gray-600">{m.description}</div>
            </div>
            <div className="flex flex-col gap-2">
              {!m.approved && <button onClick={()=>approve(m._id)} className="btn btn-primary">Approve</button>}
              <button onClick={()=>del(m._id)} className="btn btn-ghost">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
