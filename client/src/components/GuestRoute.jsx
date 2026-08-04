import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const GuestRoute = ({ children }) => {

  const { isAuthenticated, user } = useAuth();



  if (isAuthenticated) {

    if (user?.role === "admin") {

      return <Navigate to="/admin/dashboard" replace />;

    }


    return <Navigate to="/member/dashboard" replace />;

  }



  return children;

};


export default GuestRoute;