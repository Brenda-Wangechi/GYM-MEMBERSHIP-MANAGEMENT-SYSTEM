import React from "react";
import { NavLink } from "react-router-dom";
import { Dumbbell, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Membership Plans", path: "/membership-plans" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <Dumbbell className="text-green-500" size={32} />
          <span className="text-xl font-bold">
            Fit<span className="text-green-500">Gym</span>
          </span>
        </NavLink>


        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-green-500 font-semibold"
                  : "hover:text-green-500 transition"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>


        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <NavLink
            to="/login"
            className="border border-green-500 text-green-500 px-5 py-2 rounded-lg hover:bg-green-500 hover:text-white transition"
          >
            Login
          </NavLink>

          <NavLink
            to="/register"
            className="bg-green-500 px-5 py-2 rounded-lg hover:bg-green-600 transition"
          >
            Register
          </NavLink>
        </div>


        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>


      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-4">

          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className="hover:text-green-500"
            >
              {link.name}
            </NavLink>
          ))}

          <NavLink
            to="/login"
            className="text-green-500"
            onClick={() => setOpen(false)}
          >
            Login
          </NavLink>

          <NavLink
            to="/register"
            className="bg-green-500 text-center py-2 rounded-lg"
            onClick={() => setOpen(false)}
          >
            Register
          </NavLink>

        </div>
      )}

    </nav>
  );
};

export default Navbar;