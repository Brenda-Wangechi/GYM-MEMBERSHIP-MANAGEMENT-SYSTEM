import React from "react";
import {
  Dumbbell,
  HeartPulse,
  Users,
  Salad,
  Activity,
  Trophy,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Dumbbell size={45} />,
      title: "Personal Training",
      description:
        "Work one-on-one with professional trainers who create workout plans based on your fitness goals.",
    },
    {
      icon: <Activity size={45} />,
      title: "Strength Training",
      description:
        "Improve your strength, endurance, and performance with structured strength programs.",
    },
    {
      icon: <HeartPulse size={45} />,
      title: "Cardio Programs",
      description:
        "Boost your fitness level with cardio exercises designed to improve stamina and health.",
    },
    {
      icon: <Salad size={45} />,
      title: "Nutrition Guidance",
      description:
        "Get advice on healthy eating habits that support your workout and lifestyle goals.",
    },
    {
      icon: <Users size={45} />,
      title: "Group Classes",
      description:
        "Train with others in motivating group sessions that make fitness enjoyable.",
    },
    {
      icon: <Trophy size={45} />,
      title: "Fitness Progress Tracking",
      description:
        "Monitor your improvements and stay motivated throughout your fitness journey.",
    },
  ];

  return (
    <div>

      {/* Header */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold text-gray-900">
            Our <span className="text-green-600">Services</span>
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-gray-600 text-lg">
            We provide professional fitness solutions designed to help you
            build strength, improve health, and achieve your goals.
          </p>

        </div>
      </section>


      {/* Services Cards */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-3 gap-8">

            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl hover:-translate-y-2 transition"
              >

                <div className="text-green-600">
                  {service.icon}
                </div>

                <h2 className="text-xl font-bold text-gray-900 mt-5">
                  {service.title}
                </h2>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  {service.description}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* CTA */}
      <section className="bg-green-600 py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold text-white">
            Start Your Fitness Journey Today
          </h2>

          <p className="text-green-100 mt-4 text-lg">
            Join FitGym and get access to professional training and
            personalized fitness programs.
          </p>

          <button className="mt-8 bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Join Now
          </button>

        </div>
      </section>

    </div>
  );
};

export default Services;