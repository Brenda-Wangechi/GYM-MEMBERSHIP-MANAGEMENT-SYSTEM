import React, { useState } from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  Lock,
  Mail,
  Dumbbell
} from "lucide-react";


import { useAuth } from "../context/AuthContext";



const Login = () => {


  const navigate = useNavigate();


  const { login } = useAuth();



  const [formData,setFormData] = useState({

    email:"",
    password:""

  });



  const [error,setError] = useState("");




  const handleChange = (e)=>{

    setFormData({

      ...formData,

      [e.target.name]:e.target.value

    });

  };





  const handleSubmit = async(e)=>{

    e.preventDefault();


    try{


      const data = await login(formData);



      if(data.user.role === "admin"){

        navigate("/admin/dashboard");

      }

      else{

        navigate("/member/dashboard");

      }



    }

    catch(err){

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

            Fit<span className="text-green-600">
              Gym
            </span>

          </h1>


        </div>



        <h2 className="text-3xl font-bold text-center">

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




        <form
          onSubmit={handleSubmit}
          className="mt-6"
        >



          <div className="mb-4">

            <label>Email</label>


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

                className="w-full p-3 outline-none"

                placeholder="Enter email"

                required

              />


            </div>


          </div>




          <div className="mb-6">


            <label>Password</label>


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

                className="w-full p-3 outline-none"

                placeholder="Enter password"

                required

              />


            </div>


          </div>




          <button

            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"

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