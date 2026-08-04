import React from "react";
import {
  Users,
  CreditCard,
  ClipboardList,
  Activity,
  Dumbbell,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";

const Dashboard = () => {
  // Temporary role
  const role = "admin";

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <Sidebar role={role} />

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

          <StatsCard
            icon={<Users className="text-green-600" size={35} />}
            label="Members"
            value="120"
          />

          <StatsCard
            icon={<CreditCard className="text-green-600" size={35} />}
            label="Memberships"
            value="95"
          />

          <StatsCard
            icon={<ClipboardList className="text-green-600" size={35} />}
            label="Workout Plans"
            value="18"
          />

          <StatsCard
            icon={<Activity className="text-green-600" size={35} />}
            label="Trainers"
            value="8"
          />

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
