import React from "react";
import { Check, Dumbbell } from "lucide-react";
import { Link } from "react-router-dom";

const MembershipPlans = () => {
  const plans = [
    {
      name: "Basic Plan",
      price: "$20",
      features: [
        "Gym Access",
        "Basic Workout Plans",
        "Locker Access",
      ],
    },

    {
      name: "Premium Plan",
      price: "$40",
      popular: true,
      features: [
        "Full Gym Access",
        "Personal Workout Plan",
        "Trainer Support",
        "Progress Tracking",
      ],
    },

    {
      name: "VIP Plan",
      price: "$70",
      features: [
        "Unlimited Gym Access",
        "Personal Trainer",
        "Nutrition Guidance",
        "Priority Support",
      ],
    },
  ];


  return (
    <div>

      {/* Header */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold text-gray-900">
            Membership <span className="text-green-600">Plans</span>
          </h1>

          <p className="mt-5 text-gray-600 text-lg">
            Select the membership plan that matches your fitness goals.
          </p>

        </div>
      </section>


      {/* Plans */}
      <section className="bg-gray-50 py-16">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

          {plans.map((plan, index) => (

            <div
              key={index}
              className={`bg-white rounded-xl shadow-md p-8 ${
                plan.popular
                  ? "border-2 border-green-600"
                  : ""
              }`}
            >

              {plan.popular && (
                <span className="bg-green-600 text-white px-4 py-1 rounded-full text-sm">
                  Most Popular
                </span>
              )}


              <Dumbbell
                className="text-green-600 mt-5"
                size={45}
              />


              <h2 className="text-2xl font-bold text-gray-900 mt-5">
                {plan.name}
              </h2>


              <p className="text-4xl font-bold text-green-600 mt-4">
                {plan.price}
                <span className="text-gray-500 text-lg">
                  /month
                </span>
              </p>


              <ul className="mt-6 space-y-3">

                {plan.features.map((feature, i) => (

                  <li
                    key={i}
                    className="flex items-center gap-3 text-gray-700"
                  >

                    <Check
                      size={20}
                      className="text-green-600"
                    />

                    {feature}

                  </li>

                ))}

              </ul>


              <Link
                to="/register"
                className="block text-center mt-8 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Get Started
              </Link>


            </div>

          ))}

        </div>

      </section>

    </div>
  );
};

export default MembershipPlans;