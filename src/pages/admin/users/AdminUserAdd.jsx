// src/pages/admin/users/AdminUserAdd.jsx
import React, { useState } from "react";
import axios from "../../../utils/axiosInstance";
import { useNavigate } from "react-router-dom";

export default function AdminUserAdd(){
  const [form, setForm] = useState({ fullName:"", email:"", password:"", role:"member", active:true });
  const [saving, setSaving] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.post("/users", form);
      alert("User created");
      nav("/admin/users");
    } catch (err) {
      console.error(err);
      alert("Create user failed");
    } finally { setSaving(false); }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl2 shadow-soft">
      <h3 className="text-lg font-bold text-celestial-700">Add User</h3>
      <form onSubmit={submit} className="space-y-3">
        <input className="input input-bordered w-full" value={form.fullName} onChange={e=>setForm({...form,fullName:e.target.value})} placeholder="Full name" required />
        <input className="input input-bordered w-full" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" required />
        <input className="input input-bordered w-full" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Temporary password" />
        <select className="input input-bordered w-full" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
          <option value="member">member</option>
          <option value="editor">editor</option>
          <option value="admin">admin</option>
        </select>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={()=>nav("/admin/users")} className="btn btn-ghost">Cancel</button>
          <button type="submit" disabled={saving} className="btn btn-primary">{saving ? "Creating..." : "Create"}</button>
        </div>
      </form>
    </div>
  );
}
