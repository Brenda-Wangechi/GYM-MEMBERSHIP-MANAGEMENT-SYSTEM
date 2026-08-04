import React from "react";

const StatsCard = ({ icon, label, value, color = "text-green-600" }) => {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className={`${color} mb-4`}>{icon}</div>
      <h3 className="text-gray-500">{label}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
};

export default StatsCard;
