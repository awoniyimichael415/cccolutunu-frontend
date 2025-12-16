import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const token = localStorage.getItem("ccc_token");
  const role = localStorage.getItem("ccc_role");

  if (!token) return <Navigate to="/login" />;
  if (role !== "admin") return <Navigate to="/" />;

  return children;
}
