import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import BrandLoader from "../components/common/BrandLoader";

export default function PrivateRoute({ children, allowedRoles = null, adminOnly = false }) {
  const { user, token, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <BrandLoader fullScreen message="Authenticating session..." />;
  }

  // Check stored credentials if context not yet loaded
  const storedUser = user || JSON.parse(localStorage.getItem("user") || "null");
  const storedToken = token || localStorage.getItem("token");

  if (!storedUser || !storedToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const userRole = storedUser.role || "user";

  // Handle legacy adminOnly prop
  if (adminOnly && userRole !== "admin") {
    return <Navigate to="/unauthorized" state={{ from: location }} replace />;
  }

  // Handle allowedRoles array prop
  if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
    if (!allowedRoles.includes(userRole)) {
      if (userRole === "admin") {
        return <Navigate to="/admin/vehicles" replace />;
      }
      return <Navigate to="/unauthorized" state={{ from: location }} replace />;
    }
  }

  return children;
}
