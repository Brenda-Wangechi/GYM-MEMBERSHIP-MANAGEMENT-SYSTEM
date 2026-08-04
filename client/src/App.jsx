import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";


import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MembershipPlans from "./pages/MembershipPlans";
import Contact from "./pages/Contact";

import AdminDashboard from "./pages/AdminDashboard";
import MemberDashboard from "./pages/MemberDashboard";

import NotFound from "./pages/NotFound";


const App = () => {

  return (

    <>

      <Navbar />


      <Routes>


        {/* Public Routes */}

        <Route
          path="/"
          element={<Home />}
        />


        <Route
          path="/about"
          element={<About />}
        />


        <Route
          path="/services"
          element={<Services />}
        />


        <Route
          path="/membership-plans"
          element={<MembershipPlans />}
        />


        <Route
          path="/contact"
          element={<Contact />}
        />



        {/* Guest Routes */}

        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />


        <Route
          path="/register"
          element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          }
        />




        {/* Admin Dashboard */}

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">

              <AdminDashboard />

            </ProtectedRoute>
          }
        />





        {/* Member Dashboard */}

        <Route
          path="/member/dashboard"
          element={
            <ProtectedRoute role="member">

              <MemberDashboard />

            </ProtectedRoute>
          }
        />




        {/* Not Found */}

        <Route
          path="*"
          element={<NotFound />}
        />


      </Routes>



      <Footer />


    </>

  );

};


export default App;