import React from "react";
import { Target, Eye, Dumbbell } from "lucide-react";

const About = () => {
  return (
    <div>

      {/* Hero */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold text-gray-900">
            About <span className="text-green-600">FitGym</span>
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-gray-600 text-lg">
            FitGym is a modern fitness center focused on helping people
            achieve their health and fitness goals through quality training,
            personalized workout programs, and a supportive community.
          </p>

        </div>
      </section>


      {/* Our Story */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <Dumbbell
              size={100}
              className="text-green-600"
            />
          </div>


          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Our Story
            </h2>

            <p className="mt-5 text-gray-600 leading-relaxed">
              We believe fitness is not just about lifting weights or
              exercising. It is about building confidence, improving health,
              and creating a lifestyle that lasts.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Our gym provides professional trainers, structured workout
              plans, and flexible membership options designed for beginners
              and experienced athletes.
            </p>
          </div>

        </div>
      </section>


      {/* Mission & Vision */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8">


          <div className="bg-white border rounded-xl shadow-md p-8">
            <Target
              size={45}
              className="text-green-600"
            />

            <h3 className="text-2xl font-bold mt-5 text-gray-900">
              Our Mission
            </h3>

            <p className="mt-4 text-gray-600">
              To empower individuals to live healthier and stronger lives by
              providing accessible fitness programs, expert guidance, and a
              motivating environment.
            </p>
          </div>



          <div className="bg-white border rounded-xl shadow-md p-8">
            <Eye
              size={45}
              className="text-green-600"
            />

            <h3 className="text-2xl font-bold mt-5 text-gray-900">
              Our Vision
            </h3>

            <p className="mt-4 text-gray-600">
              To become a trusted fitness partner where everyone can achieve
              their personal health goals and build lasting habits.
            </p>
          </div>


        </div>
      </section>


      {/* Values */}
      <section className="bg-green-600 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-white">
            What We Stand For
          </h2>


          <div className="grid md:grid-cols-3 gap-8 mt-10">

            <div className="text-white">
              <h3 className="text-xl font-semibold">
                Commitment
              </h3>

              <p className="mt-3 text-green-100">
                Helping members stay consistent and reach their goals.
              </p>
            </div>


            <div className="text-white">
              <h3 className="text-xl font-semibold">
                Community
              </h3>

              <p className="mt-3 text-green-100">
                Creating a supportive environment for everyone.
              </p>
            </div>


            <div className="text-white">
              <h3 className="text-xl font-semibold">
                Excellence
              </h3>

              <p className="mt-3 text-green-100">
                Providing quality training and fitness solutions.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};

export default About;