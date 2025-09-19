// components/PublicRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

interface PublicRouteProps {
  children: React.ReactNode;
}

const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
  const token = Cookies.get("accessToken");

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

export default PublicRoute;
