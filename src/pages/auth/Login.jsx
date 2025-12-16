import React, { useContext, useState } from "react";
import api from "../../services/api";
import { AuthContext } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password,setPassword] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.login(email, password);
      const { token, user } = res.data;
      login(token, user);
      nav("/");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="bg-white p-6 rounded-xl2 shadow-soft">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <form onSubmit={submit} className="space-y-3">
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full input input-bordered" />
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full input input-bordered" />
          <button className="btn btn-primary w-full">Login</button>
        </form>
      </div>
    </div>
  );
}
