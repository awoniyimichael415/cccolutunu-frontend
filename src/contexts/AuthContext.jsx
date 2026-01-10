import React, { createContext, useEffect, useState, useContext } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

// ✅ ADD THIS HOOK
export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [token, setToken] = useState(localStorage.getItem("ccc_token"));
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("ccc_user") || "null")
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem("ccc_token", token);
      api.setToken(token);
    } else {
      localStorage.removeItem("ccc_token");
      api.setToken(null);
    }
  }, [token]);

  const login = (t, u) => {
    setToken(t);
    setUser(u);
    localStorage.setItem("ccc_user", JSON.stringify(u));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("ccc_user");
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{ token, user, login, logout, loading, setLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
};
