import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const userEmail = localStorage.getItem("userEmail");

  if (!userEmail) {
    // redirect to home and open login panel
    return <Navigate to={`/?auth=login`} state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
