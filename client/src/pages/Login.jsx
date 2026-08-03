import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, Dumbbell } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:5000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });


      const data = await response.json();


      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }


      // Store JWT token
      localStorage.setItem("token", data.access_token);


      // Redirect to dashboard
      navigate("/dashboard");

    } catch (err) {
      setError(err.message);
    }
  };


  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        {/* Logo */}
        <div className="flex justify-center items-center gap-2 mb-6">
          <Dumbbell className="text-green-600" size={35} />

          <h1 className="text-2xl font-bold text-gray-900">
            Fit<span className="text-green-600">Gym</span>
          </h1>
        </div>


        <h2 className="text-3xl font-bold text-center text-gray-900">
          Welcome Back
        </h2>

        <p className="text-gray-600 text-center mt-2">
          Login to access your account
        </p>


        {error && (
          <p className="bg-red-100 text-red-600 p-3 rounded mt-5">
            {error}
          </p>
        )}


        <form onSubmit={handleSubmit} className="mt-6">


          {/* Email */}
          <div className="mb-4">

            <label className="text-gray-700">
              Email
            </label>

            <div className="flex items-center border rounded-lg mt-2 px-3">

              <Mail
                size={20}
                className="text-gray-400"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                className="w-full p-3 outline-none"
                required
              />

            </div>

          </div>


          {/* Password */}
          <div className="mb-6">

            <label className="text-gray-700">
              Password
            </label>


            <div className="flex items-center border rounded-lg mt-2 px-3">

              <Lock
                size={20}
                className="text-gray-400"
              />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full p-3 outline-none"
                required
              />

            </div>

          </div>


          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Login
          </button>


        </form>


        <p className="text-center text-gray-600 mt-6">

          Don't have an account?

          <Link
            to="/register"
            className="text-green-600 font-semibold ml-2"
          >
            Register
          </Link>

        </p>


      </div>

    </div>
  );
};

export default Login;