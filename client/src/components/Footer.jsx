import React from "react";
import { Dumbbell, Globe, Mail, Phone } from "lucide-react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Dumbbell className="text-green-500" size={32} />

            <h2 className="text-2xl font-bold">
              Fit<span className="text-green-500">Gym</span>
            </h2>
          </div>

          <p className="text-gray-400">
            Manage your fitness journey with professional trainers,
            personalized workouts, and flexible memberships.
          </p>
        </div>


        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-green-500">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-300">

            <li>
              <NavLink 
                to="/" 
                className="hover:text-green-500"
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="/about" 
                className="hover:text-green-500"
              >
                About
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="/services" 
                className="hover:text-green-500"
              >
                Services
              </NavLink>
            </li>

            <li>
              <NavLink 
                to="/contact" 
                className="hover:text-green-500"
              >
                Contact
              </NavLink>
            </li>

          </ul>
        </div>


        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-green-500">
            Services
          </h3>

          <ul className="space-y-2 text-gray-300">

            <li>Personal Training</li>
            <li>Workout Plans</li>
            <li>Membership Management</li>
            <li>Fitness Guidance</li>

          </ul>
        </div>


        {/* Social / Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-green-500">
            Follow Us
          </h3>

          <div className="flex gap-4">

            <a
              href="#"
              className="hover:text-green-500 cursor-pointer"
              title="Website"
            >
              <Globe size={28} />
            </a>


            <a
              href="mailto:info@fitgym.com"
              className="hover:text-green-500 cursor-pointer"
              title="Email"
            >
              <Mail size={28} />
            </a>


            <a
              href="tel:+254700000000"
              className="hover:text-green-500 cursor-pointer"
              title="Phone"
            >
              <Phone size={28} />
            </a>

          </div>
        </div>

      </div>


      {/* Bottom */}
      <div className="border-t border-gray-700 py-5 text-center text-gray-400">
        © {new Date().getFullYear()} FitGym. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;