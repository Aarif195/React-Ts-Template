import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoutes = () => {
//   const { user } = useAuth(); 

  // if no user, redirect to login page
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

  // if user exists, allow access
  return <Outlet />;
};

export default ProtectedRoutes;
