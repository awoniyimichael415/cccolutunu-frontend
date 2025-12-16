import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function AdminEvents(){
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ title:"", description:"", date:"", time:"", venue:"", capacity:0 });
  const [editing, setEditing] = useState(null);

  const load = async ()=> {
    try { const r = await api.getEvents(); setEvents(r.data); } catch(e){ console.error(e) }
  };
  useEffect(()=>{ load() },[]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if(editing){
        await api.updateEvent(editing._id, form);
      } else {
        await api.createEvent(form);
      }
      setForm({ title:"", description:"", date:"", time:"", venue:"", capacity:0 });
      setEditing(null);
      await load();
    } catch (err){ console.error(err); alert("Save failed") }
  };

  const edit = (ev) => setEditing(ev) || setForm({ title:ev.title, description:ev.description, date: ev.date?.slice(0,10) || "", time: ev.time || "", venue: ev.venue || "", capacity: ev.capacity || 0 });

  const del = async (id) => { if(!confirm("Delete event?")) return; await api.deleteEvent(id); await load(); };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold">Manage Events</h3>

      <div className="bg-white p-4 rounded-xl2 shadow-soft">
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input required value={form.title} onChange={e=>setForm({...form, title:e.target.value})} placeholder="Title" className="input input-bordered col-span-2" />
          <input value={form.date} onChange={e=>setForm({...form, date:e.target.value})} type="date" className="input input-bordered" />
          <input value={form.time} onChange={e=>setForm({...form, time:e.target.value})} placeholder="Time" className="input input-bordered" />
          <input value={form.venue} onChange={e=>setForm({...form, venue:e.target.value})} placeholder="Venue" className="input input-bordered md:col-span-3"/>
          <textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} className="input input-bordered md:col-span-3" placeholder="Description" />
          <input type="number" value={form.capacity} onChange={e=>setForm({...form, capacity:Number(e.target.value)})} className="input input-bordered" placeholder="Capacity" />
          <div className="md:col-span-3 flex justify-end gap-2">
            {editing && <button onClick={()=>{ setEditing(null); setForm({ title:"", description:"", date:"", time:"", venue:"", capacity:0 }) }} className="btn btn-ghost">Cancel</button>}
            <button type="submit" className="btn btn-primary">{editing ? "Update" : "Create"}</button>
          </div>
        </form>
      </div>

      <div className="grid gap-3">
        {events.map(ev => (
          <div key={ev._id} className="bg-white p-4 rounded-xl2 shadow-soft flex justify-between items-center">
            <div>
              <div className="font-semibold">{ev.title}</div>
              <div className="text-xs text-gray-500">{new Date(ev.date).toLocaleString()}</div>
              <div className="text-sm text-gray-600">{ev.venue}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>edit(ev)} className="btn btn-ghost">Edit</button>
              <button onClick={()=>del(ev._id)} className="btn btn-ghost">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
