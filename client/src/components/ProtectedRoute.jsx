import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const ProtectedRoute = ({ children, role }) => {

  const { user, isAuthenticated } = useAuth();



  // Not logged in
  if (!isAuthenticated) {

    return <Navigate to="/login" replace />;

  }



  // User has wrong role
  if (role && user?.role !== role) {


    if (user?.role === "admin") {

      return (
        <Navigate
          to="/admin/dashboard"
          replace
        />
      );

    }



    if (user?.role === "member") {

      return (
        <Navigate
          to="/member/dashboard"
          replace
        />
      );

    }


  }



  return children;

};


export default ProtectedRoute;