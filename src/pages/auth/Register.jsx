import React, { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function Register(){
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.register(form);
      alert("Registered. Please login.");
      nav("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };
  return (
    <div className="max-w-md mx-auto py-12">
      <div className="bg-white p-6 rounded-xl2 shadow-soft">
        <h2 className="text-xl font-bold mb-4">Create account</h2>
        <form onSubmit={submit} className="space-y-3">
          <input value={form.fullName} onChange={e=>setForm({...form, fullName: e.target.value})} placeholder="Full name" className="w-full input input-bordered" />
          <input value={form.email} onChange={e=>setForm({...form, email: e.target.value})} placeholder="Email" className="w-full input input-bordered" />
          <input value={form.password} onChange={e=>setForm({...form, password: e.target.value})} type="password" placeholder="Password" className="w-full input input-bordered" />
          <button className="btn btn-primary w-full">Register</button>
        </form>
      </div>
    </div>
  );
}
