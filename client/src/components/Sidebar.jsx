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

const Sidebar = ({ role = "member", onNavigate, active = "dashboard" }) => {
  const items = [
    { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { key: "profile", label: "Profile", icon: <UserCircle size={20} /> },
    { key: "membership", label: "Membership", icon: <CreditCard size={20} /> },
    { key: "workouts", label: "Workout Plans", icon: <ClipboardList size={20} /> },
  ];

  const adminItems = [
    { key: "users", label: "Users", icon: <Users size={20} /> },
    { key: "trainers", label: "Trainers", icon: <Activity size={20} /> },
    { key: "exercises", label: "Exercises", icon: <Dumbbell size={20} /> },
  ];

  const handleClick = (key) => {
    if (onNavigate) {
      onNavigate(key);
    }
  };

  return (
    <aside className="w-72 bg-white shadow-lg">
      <div className="border-b p-6">
        <h1 className="text-2xl font-bold">
          Fit<span className="text-green-600">Gym</span>
        </h1>
      </div>

      <nav className="p-5 space-y-2">
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => handleClick(item.key)}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${
              active === item.key
                ? "bg-green-600 text-white"
                : "hover:bg-green-50"
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}

        {role === "admin" && (
          <>
            {adminItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleClick(item.key)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${
                  active === item.key
                    ? "bg-green-600 text-white"
                    : "hover:bg-green-50"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </>
        )}

        <button
          onClick={() => handleClick("logout")}
          className="w-full flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 transition"
        >
          <LogOut size={20} />
          Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
