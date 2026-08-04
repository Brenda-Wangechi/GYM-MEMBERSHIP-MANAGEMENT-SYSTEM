import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Dumbbell } from "lucide-react";
import { useAuth } from "../context/AuthContext";


const Register = () => {

  const navigate = useNavigate();

  const { register } = useAuth();


  const [formData, setFormData] = useState({

    name: "",
    email: "",
    password: "",
    role: "member",

  });


  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");



  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };



  const handleSubmit = async (e) => {

    e.preventDefault();


    setError("");

    setSuccess("");


    try {


      await register(formData);



      setSuccess(
        "Account created successfully!"
      );


      setTimeout(() => {

        navigate("/login");

      }, 1500);



    } catch (err) {


      setError(err.message);


    }


  };




  return (

    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">


      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">



        <div className="flex justify-center items-center gap-2 mb-6">


          <Dumbbell
            className="text-green-600"
            size={35}
          />


          <h1 className="text-2xl font-bold">

            Fit
            <span className="text-green-600">
              Gym
            </span>

          </h1>


        </div>



        <h2 className="text-3xl font-bold text-center">

          Create Account

        </h2>



        <p className="text-center text-gray-600 mt-2">

          Join our fitness community today

        </p>




        {error && (

          <p className="bg-red-100 text-red-600 p-3 rounded mt-5">

            {error}

          </p>

        )}




        {success && (

          <p className="bg-green-100 text-green-700 p-3 rounded mt-5">

            {success}

          </p>

        )}





        <form
          onSubmit={handleSubmit}
          className="mt-6"
        >



          <div className="mb-4">


            <label className="text-gray-700">
              Full Name
            </label>



            <div className="flex items-center border rounded-lg mt-2 px-3">


              <User
                size={20}
                className="text-gray-400"
              />


              <input

                type="text"

                name="name"

                value={formData.name}

                onChange={handleChange}

                placeholder="Enter your name"

                className="w-full p-3 outline-none"

                required

              />


            </div>


          </div>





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





          <div className="mb-4">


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

                placeholder="Create password"

                className="w-full p-3 outline-none"

                required

              />


            </div>


          </div>





          <div className="mb-6">


            <label className="text-gray-700">
              Account Type
            </label>



            <select

              name="role"

              value={formData.role}

              onChange={handleChange}

              className="w-full border rounded-lg p-3 mt-2"

            >


              <option value="member">
                Member
              </option>


              <option value="admin">
                Admin
              </option>


            </select>


          </div>





          <button

            type="submit"

            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"

          >

            Register

          </button>




        </form>





        <p className="text-center text-gray-600 mt-6">


          Already have an account?


          <Link

            to="/login"

            className="text-green-600 font-semibold ml-2"

          >

            Login

          </Link>


        </p>



      </div>


    </div>

  );

};


export default Register;