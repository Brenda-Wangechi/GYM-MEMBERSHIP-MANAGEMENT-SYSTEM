import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Dumbbell, LogOut, UserCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navLinkClass = ({ isActive }) =>
  `transition${
    isActive ? " text-green-600 font-semibold" : " hover:text-green-600"
  }`;

const Navbar = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const dashboardLink = () => {
    if (!user) return "/login";

    if (user.role === "admin") {
      return "/admin/dashboard";
    }

    return "/member/dashboard";
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" end className="flex items-center gap-2">
          <Dumbbell className="text-green-600" size={32} />
          <h1 className="text-2xl font-bold">
            Fit<span className="text-green-600">Gym</span>
          </h1>
        </NavLink>

        {/* Links */}
        <div className="hidden md:flex items-center gap-6">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/services" className={navLinkClass}>
            Services
          </NavLink>
          <NavLink to="/membership-plans" className={navLinkClass}>
            Membership Plans
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </div>

        {/* Authentication */}
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <NavLink
                to={dashboardLink()}
                className="flex items-center gap-2 text-green-600 font-semibold"
              >
                <UserCircle size={22} />
                Dashboard
              </NavLink>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="text-green-600 font-semibold">
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Register
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
