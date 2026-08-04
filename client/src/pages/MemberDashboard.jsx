import React, { useState, useEffect } from "react";
import {
  User,
  CreditCard,
  Dumbbell,
  Calendar,
  ShieldCheck,
  Clock,
  Activity,
  UserCircle,
} from "lucide-react";

import StatsCard from "../components/StatsCard";
import Loader from "../components/Loader";

import { getMyProfile } from "../services/userService";
import { getMyMembership } from "../services/membershipService";

const MemberDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [membership, setMembership] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError("");
      try {
        const [p, m] = await Promise.allSettled([
          getMyProfile(),
          getMyMembership(),
        ]);

        if (p.status === "fulfilled") setProfile(p.value);
        if (m.status === "fulfilled") setMembership(m.value);

        if (p.status === "rejected" && m.status === "rejected") {
          setError("Could not load your data. Please ensure the backend is running.");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <Loader text="Loading your dashboard..." />
      </div>
    );
  }

  // Everything flows from the backend models via the membership response.
  const workoutPlan = membership?.workout_plan || null;
  const trainer = workoutPlan?.trainer || null;

  const statusText = membership?.status || "Active";
  const renewalDate = membership?.expiry_date || "—";
  const planName = workoutPlan?.name || "—";
  const trainerName = trainer?.name || "—";
  const memberName = profile?.name || "there";

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome Back, {memberName} 👋
        </h1>
        <p className="text-gray-600">
          View your membership details, assigned trainer, and workout plan.
        </p>
      </div>

      {error && (
        <p className="bg-yellow-100 text-yellow-700 p-3 rounded mb-6">{error}</p>
      )}

      {/* Statistics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          icon={<User className="text-green-500" size={32} />}
          label="Profile Status"
          value={profile ? "Complete" : "—"}
        />
        <StatsCard
          icon={<CreditCard className="text-blue-500" size={32} />}
          label="Membership"
          value={statusText}
        />
        <StatsCard
          icon={<Dumbbell className="text-purple-500" size={32} />}
          label="Workout Plan"
          value={planName}
        />
        <StatsCard
          icon={<Calendar className="text-orange-500" size={32} />}
          label="Renewal Date"
          value={renewalDate}
        />
      </div>

      {/* Membership Summary & Workout */}
      <div className="grid lg:grid-cols-2 gap-6 mt-10">
        {/* Membership Summary */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Membership Summary</h2>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <ShieldCheck className="text-green-600" size={28} />
              <div>
                <p className="text-gray-500 text-sm">Membership Status</p>
                <h3 className="font-semibold text-lg">{statusText}</h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Calendar className="text-orange-500" size={28} />
              <div>
                <p className="text-gray-500 text-sm">Expiry Date</p>
                <h3 className="font-semibold text-lg">{renewalDate}</h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Activity className="text-blue-500" size={28} />
              <div>
                <p className="text-gray-500 text-sm">Membership Type</p>
                <h3 className="font-semibold text-lg">
                  {membership?.membership_type || "—"}
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Assigned Trainer & Workout Plan */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Assigned Trainer & Workout Plan</h2>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <UserCircle className="text-green-600" size={28} />
              <div>
                <p className="text-gray-500 text-sm">Assigned Trainer</p>
                <h3 className="font-semibold text-lg">{trainerName}</h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Dumbbell className="text-purple-500" size={28} />
              <div>
                <p className="text-gray-500 text-sm">Workout Plan</p>
                <h3 className="font-semibold text-lg">{planName}</h3>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Clock className="text-green-600" size={28} />
              <div>
                <p className="text-gray-500 text-sm">Description</p>
                <h3 className="font-semibold text-lg">
                  {workoutPlan?.description || "No description available."}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Workout Plan Exercises */}
      {workoutPlan?.exercises?.length > 0 && (
        <div className="bg-white rounded-xl shadow p-6 mt-10">
          <h2 className="text-2xl font-bold mb-6">Workout Plan Exercises</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-sm">
                <tr>
                  <th className="p-4">Exercise</th>
                  <th className="p-4">Muscle Group</th>
                  <th className="p-4">Sets</th>
                  <th className="p-4">Reps</th>
                  <th className="p-4">Rest (sec)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {workoutPlan.exercises.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="p-4 font-medium">
                      {item.exercise?.name || "—"}
                    </td>
                    <td className="p-4 text-gray-600">
                      {item.exercise?.muscle_group || "—"}
                    </td>
                    <td className="p-4 text-gray-600">{item.sets}</td>
                    <td className="p-4 text-gray-600">{item.repetitions}</td>
                    <td className="p-4 text-gray-600">{item.rest_time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemberDashboard;
