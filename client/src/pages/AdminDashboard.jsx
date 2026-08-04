import React from "react";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Dumbbell,
  UserCircle,
  Activity,
  ClipboardList,
  LogOut,
} from "lucide-react";

const Dashboard = () => {
  // Temporary role
  const role = "admin";

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-lg">

        <div className="border-b p-6">
          <h1 className="text-2xl font-bold">
            Fit<span className="text-green-600">Gym</span>
          </h1>
        </div>

        <nav className="p-5 space-y-2">

          <button className="w-full flex items-center gap-3 bg-green-600 text-white p-3 rounded-lg">
            <LayoutDashboard size={20} />
            Dashboard
          </button>

          <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-green-50 transition">
            <UserCircle size={20} />
            Profile
          </button>

          <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-green-50 transition">
            <CreditCard size={20} />
            Membership
          </button>

          <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-green-50 transition">
            <ClipboardList size={20} />
            Workout Plans
          </button>

          {role === "admin" && (
            <>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-green-50 transition">
                <Users size={20} />
                Users
              </button>

              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-green-50 transition">
                <Activity size={20} />
                Trainers
              </button>

              <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-green-50 transition">
                <Dumbbell size={20} />
                Exercises
              </button>
            </>
          )}

          <button className="w-full flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 transition">
            <LogOut size={20} />
            Logout
          </button>

        </nav>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard
            </h1>

            <p className="text-gray-600">
              Welcome back! Here's an overview of your gym.
            </p>
          </div>

          <div className="bg-white px-5 py-3 rounded-lg shadow">
            👋 Hello, Admin
          </div>

        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-white rounded-xl shadow p-6">
            <Users className="text-green-600 mb-4" size={35} />
            <h3 className="text-gray-500">Members</h3>
            <p className="text-3xl font-bold mt-2">120</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <CreditCard className="text-green-600 mb-4" size={35} />
            <h3 className="text-gray-500">Memberships</h3>
            <p className="text-3xl font-bold mt-2">95</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <ClipboardList className="text-green-600 mb-4" size={35} />
            <h3 className="text-gray-500">Workout Plans</h3>
            <p className="text-3xl font-bold mt-2">18</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <Activity className="text-green-600 mb-4" size={35} />
            <h3 className="text-gray-500">Trainers</h3>
            <p className="text-3xl font-bold mt-2">8</p>
          </div>

        </div>

        {/* Bottom Grid */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-semibold mb-6">
              Quick Actions
            </h2>

            <div className="grid grid-cols-2 gap-4">

              <button className="bg-green-50 hover:bg-green-100 rounded-lg p-6 flex flex-col items-center gap-3 transition">
                <Users className="text-green-600" size={32} />
                <span>Members</span>
              </button>

              <button className="bg-green-50 hover:bg-green-100 rounded-lg p-6 flex flex-col items-center gap-3 transition">
                <CreditCard className="text-green-600" size={32} />
                <span>Memberships</span>
              </button>

              <button className="bg-green-50 hover:bg-green-100 rounded-lg p-6 flex flex-col items-center gap-3 transition">
                <ClipboardList className="text-green-600" size={32} />
                <span>Workouts</span>
              </button>

              <button className="bg-green-50 hover:bg-green-100 rounded-lg p-6 flex flex-col items-center gap-3 transition">
                <Dumbbell className="text-green-600" size={32} />
                <span>Exercises</span>
              </button>

            </div>

          </div>

          {/* System Overview */}
          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-semibold mb-6">
              System Overview
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                  <Users className="text-green-600" />
                  <span>Total Members</span>
                </div>

                <strong>120</strong>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                  <CreditCard className="text-green-600" />
                  <span>Active Memberships</span>
                </div>

                <strong>95</strong>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                  <ClipboardList className="text-green-600" />
                  <span>Workout Plans</span>
                </div>

                <strong>18</strong>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                  <Activity className="text-green-600" />
                  <span>Trainers</span>
                </div>

                <strong>8</strong>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                  <Dumbbell className="text-green-600" />
                  <span>Exercises</span>
                </div>

                <strong>56</strong>
              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
};

export default Dashboard;