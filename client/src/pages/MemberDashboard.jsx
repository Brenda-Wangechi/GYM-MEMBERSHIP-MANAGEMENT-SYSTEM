import React from "react";
import {
  User,
  CreditCard,
  Dumbbell,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Clock,
} from "lucide-react";

const MemberDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome Back 👋
        </h1>

        <p className="text-gray-600">
          View your membership details and workout information.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

        <div className="bg-white rounded-xl shadow p-6">
          <User className="text-green-500 mb-3" size={32} />
          <h3 className="text-gray-500">Profile Status</h3>
          <p className="text-2xl font-bold">Complete</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <CreditCard className="text-blue-500 mb-3" size={32} />
          <h3 className="text-gray-500">Membership</h3>
          <p className="text-2xl font-bold">Active</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <Dumbbell className="text-purple-500 mb-3" size={32} />
          <h3 className="text-gray-500">Workout Plan</h3>
          <p className="text-2xl font-bold">Assigned</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <Calendar className="text-orange-500 mb-3" size={32} />
          <h3 className="text-gray-500">Renewal Date</h3>
          <p className="text-2xl font-bold">30 Aug 2026</p>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="mt-10">

        <h2 className="text-2xl font-bold text-gray-800 mb-5">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">
              My Profile
            </h3>

            <p className="text-gray-600 mt-2">
              View and update your personal information.
            </p>

            <button className="mt-4 flex items-center text-green-600 font-semibold">
              View
              <ArrowRight size={18} className="ml-2" />
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">
              Membership
            </h3>

            <p className="text-gray-600 mt-2">
              Check your membership status and renewal details.
            </p>

            <button className="mt-4 flex items-center text-green-600 font-semibold">
              View
              <ArrowRight size={18} className="ml-2" />
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">
              Workout Plan
            </h3>

            <p className="text-gray-600 mt-2">
              View your assigned exercises and schedule.
            </p>

            <button className="mt-4 flex items-center text-green-600 font-semibold">
              View
              <ArrowRight size={18} className="ml-2" />
            </button>
          </div>

        </div>

      </div>

      {/* Membership Summary */}
      <div className="grid lg:grid-cols-2 gap-6 mt-10">

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold mb-6">
            Membership Summary
          </h2>

          <div className="space-y-5">

            <div className="flex items-center gap-4">
              <ShieldCheck className="text-green-600" size={28} />

              <div>
                <p className="text-gray-500 text-sm">
                  Membership Status
                </p>

                <h3 className="font-semibold text-lg">
                  Active
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Calendar className="text-orange-500" size={28} />

              <div>
                <p className="text-gray-500 text-sm">
                  Expiry Date
                </p>

                <h3 className="font-semibold text-lg">
                  30 August 2026
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <User className="text-blue-500" size={28} />

              <div>
                <p className="text-gray-500 text-sm">
                  Assigned Trainer
                </p>

                <h3 className="font-semibold text-lg">
                  John Mwangi
                </h3>
              </div>
            </div>

          </div>

        </div>

        {/* Upcoming Workout */}
        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold mb-6">
            Upcoming Workout
          </h2>

          <div className="space-y-5">

            <div className="flex items-center gap-4">
              <Dumbbell className="text-purple-500" size={28} />

              <div>
                <p className="text-gray-500 text-sm">
                  Workout Plan
                </p>

                <h3 className="font-semibold text-lg">
                  Full Body Strength
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Clock className="text-green-600" size={28} />

              <div>
                <p className="text-gray-500 text-sm">
                  Next Session
                </p>

                <h3 className="font-semibold text-lg">
                  Monday • 8:00 AM
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Calendar className="text-blue-500" size={28} />

              <div>
                <p className="text-gray-500 text-sm">
                  Duration
                </p>

                <h3 className="font-semibold text-lg">
                  60 Minutes
                </h3>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default MemberDashboard;