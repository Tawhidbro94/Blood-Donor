import { Navigate, Outlet } from "react-router";
import { useAuth } from "@/context/AuthContext";

// Only logged-in users get past this. Everyone else goes to /auth.
export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  if (loading) return <p className="p-8 text-center">Loading...</p>;
  return user ? <Outlet /> : <Navigate to="/auth" replace />;
}
