// src/utils/axiosInstance.js
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const instance = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 20000
});

// Attach token from localStorage (keeps in sync on each request)
instance.interceptors.request.use((cfg) => {
  try {
    const token = localStorage.getItem("ccc_token");
    if (token) cfg.headers.Authorization = `Bearer ${token}`;
  } catch (e) {
    // ignore
  }
  return cfg;
});

export default instance;
