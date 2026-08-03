import React from "react";
import { Link } from "react-router-dom";
import { Dumbbell, Users, Trophy, HeartPulse } from "lucide-react";

const Home = () => {
  return (
    <div>

      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-5xl font-bold text-gray-900 leading-tight">
              Build Your
              <span className="text-green-600"> Strongest </span>
              Self
            </h1>

            <p className="mt-6 text-gray-600 text-lg">
              Join our gym community and achieve your fitness goals with
              professional trainers, personalized workout plans, and flexible
              memberships.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                to="/register"
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Join Now
              </Link>

              <Link
                to="/login"
                className="border border-green-600 text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition"
              >
                Login
              </Link>
            </div>
          </div>


          <div className="flex justify-center">
            <div className="bg-green-100 rounded-full p-16">
              <Dumbbell 
                size={120}
                className="text-green-600"
              />
            </div>
          </div>

        </div>
      </section>


      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center text-gray-900">
            Why Choose Our Gym?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-10">

            <div className="bg-white shadow-md rounded-xl p-6 text-center">
              <Users 
                size={40}
                className="text-green-600 mx-auto"
              />

              <h3 className="text-xl font-semibold mt-4">
                Expert Trainers
              </h3>

              <p className="text-gray-600 mt-3">
                Get guidance from experienced fitness professionals.
              </p>
            </div>


            <div className="bg-white shadow-md rounded-xl p-6 text-center">
              <HeartPulse
                size={40}
                className="text-green-600 mx-auto"
              />

              <h3 className="text-xl font-semibold mt-4">
                Healthy Lifestyle
              </h3>

              <p className="text-gray-600 mt-3">
                Follow workout plans designed for your fitness goals.
              </p>
            </div>


            <div className="bg-white shadow-md rounded-xl p-6 text-center">
              <Trophy
                size={40}
                className="text-green-600 mx-auto"
              />

              <h3 className="text-xl font-semibold mt-4">
                Achieve Results
              </h3>

              <p className="text-gray-600 mt-3">
                Track progress and stay motivated throughout your journey.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* Call To Action */}
      <section className="bg-green-600 py-16">
        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold text-white">
            Ready To Start Your Fitness Journey?
          </h2>

          <p className="text-green-100 mt-4 text-lg">
            Create your account today and become part of our fitness community.
          </p>

          <Link
            to="/register"
            className="inline-block mt-8 bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Register Today
          </Link>

        </div>
      </section>

    </div>
  );
};

export default Home;