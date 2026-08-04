import React, { useState, useEffect, useCallback } from "react";
import {
  Users,
  CreditCard,
  ClipboardList,
  Activity,
  Dumbbell,
  Plus,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";
import Loader from "../components/Loader";
import Modal from "../components/Modal";

import MemberTable from "../components/MemberTable";
import MembershipTable from "../components/MembershipTable";
import TrainerTable from "../components/TrainerTable";
import ExerciseTable from "../components/ExerciseTable";
import WorkoutTable from "../components/WorkoutTable";

import {
  getUsers,
  updateUser,
  deleteUser,
} from "../services/userService";
import {
  getMemberships,
  createMembership,
  updateMembership,
  deleteMembership,
} from "../services/membershipService";
import {
  getTrainers,
  createTrainer,
  updateTrainer,
  deleteTrainer,
} from "../services/trainerService";
import {
  getExercises,
  createExercise,
  updateExercise,
  deleteExercise,
} from "../services/exerciseService";
import {
  getWorkoutPlans,
  createWorkoutPlan,
  updateWorkoutPlan,
  deleteWorkoutPlan,
} from "../services/workoutService";

const Dashboard = () => {
  const role = "admin";
  const [active, setActive] = useState("dashboard");

  // Data state
  const [users, setUsers] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [workouts, setWorkouts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create"); // "create" | "edit"
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  const [stats, setStats] = useState({
    members: 0,
    memberships: 0,
    workouts: 0,
    trainers: 0,
  });

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [u, m, t, e, w] = await Promise.all([
        getUsers(),
        getMemberships(),
        getTrainers(),
        getExercises(),
        getWorkoutPlans(),
      ]);

      setUsers(u);
      setMemberships(m);
      setTrainers(t);
      setExercises(e);
      setWorkouts(w);

      setStats({
        members: u.length,
        memberships: m.length,
        workouts: w.length,
        trainers: t.length,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const openCreate = () => {
    setModalMode("create");
    setEditingItem(null);
    setFormData({});
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setModalMode("edit");
    setEditingItem(item);
    setFormData({ ...item });
    setModalOpen(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (active === "users") {
        if (modalMode === "edit") {
          await updateUser(editingItem.id, formData);
        }
      } else if (active === "memberships") {
        if (modalMode === "create") {
          await createMembership(formData);
        } else {
          await updateMembership(editingItem.id, formData);
        }
      } else if (active === "trainers") {
        if (modalMode === "create") {
          await createTrainer(formData);
        } else {
          await updateTrainer(editingItem.id, formData);
        }
      } else if (active === "exercises") {
        if (modalMode === "create") {
          await createExercise(formData);
        } else {
          await updateExercise(editingItem.id, formData);
        }
      } else if (active === "workouts") {
        if (modalMode === "create") {
          await createWorkoutPlan(formData);
        } else {
          await updateWorkoutPlan(editingItem.id, formData);
        }
      }
      setModalOpen(false);
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    setError("");
    try {
      if (active === "users") {
        await deleteUser(item.id);
      } else if (active === "memberships") {
        await deleteMembership(item.id);
      } else if (active === "trainers") {
        await deleteTrainer(item.id);
      } else if (active === "exercises") {
        await deleteExercise(item.id);
      } else if (active === "workouts") {
        await deleteWorkoutPlan(item.id);
      }
      fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const renderFormFields = () => {
    if (active === "users") {
      return (
        <>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Name</label>
            <input
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
              required
            />
          </div>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
              required
            />
          </div>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Role</label>
            <select
              name="role"
              value={formData.role || "member"}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
            >
              <option value="member">Member</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </>
      );
    }

    if (active === "memberships") {
      return (
        <>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Membership Type</label>
            <input
              name="membership_type"
              value={formData.membership_type || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
              required
            />
          </div>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Start Date</label>
            <input
              type="date"
              name="start_date"
              value={formData.start_date || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
              required
            />
          </div>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Expiry Date</label>
            <input
              type="date"
              name="expiry_date"
              value={formData.expiry_date || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
              required
            />
          </div>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">User ID</label>
            <input
              type="number"
              name="user_id"
              value={formData.user_id || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
              required
            />
          </div>
        </>
      );
    }

    if (active === "trainers") {
      return (
        <>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Name</label>
            <input
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
              required
            />
          </div>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
              required
            />
          </div>
        </>
      );
    }

    if (active === "exercises") {
      return (
        <>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Name</label>
            <input
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
              required
            />
          </div>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Muscle Group</label>
            <input
              name="muscle_group"
              value={formData.muscle_group || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
            />
          </div>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              rows="3"
              className="w-full border rounded-lg p-3 outline-none"
            />
          </div>
        </>
      );
    }

    if (active === "workouts") {
      return (
        <>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Name</label>
            <input
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
              required
            />
          </div>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Trainer ID</label>
            <input
              type="number"
              name="trainer_id"
              value={formData.trainer_id || ""}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none"
              required
            />
          </div>
          <div className="mb-4">
            <label className="text-gray-700 block mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              rows="3"
              className="w-full border rounded-lg p-3 outline-none"
            />
          </div>
        </>
      );
    }

    return null;
  };

  const renderContent = () => {
    if (loading) {
      return <Loader text="Loading data..." />;
    }

    if (active === "dashboard") {
      return (
        <>
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6">
            <StatsCard
              icon={<Users className="text-green-600" size={35} />}
              label="Members"
              value={stats.members}
            />
            <StatsCard
              icon={<CreditCard className="text-green-600" size={35} />}
              label="Memberships"
              value={stats.memberships}
            />
            <StatsCard
              icon={<ClipboardList className="text-green-600" size={35} />}
              label="Workout Plans"
              value={stats.workouts}
            />
            <StatsCard
              icon={<Activity className="text-green-600" size={35} />}
              label="Trainers"
              value={stats.trainers}
            />
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow p-6 mt-8">
            <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { key: "users", label: "Members", icon: <Users size={24} /> },
                { key: "memberships", label: "Memberships", icon: <CreditCard size={24} /> },
                { key: "workouts", label: "Workouts", icon: <ClipboardList size={24} /> },
                { key: "exercises", label: "Exercises", icon: <Dumbbell size={24} /> },
                { key: "trainers", label: "Trainers", icon: <Activity size={24} /> },
              ].map((action) => (
                <button
                  key={action.key}
                  onClick={() => setActive(action.key)}
                  className="bg-green-50 hover:bg-green-100 rounded-lg p-6 flex flex-col items-center gap-3 transition"
                >
                  <span className="text-green-600">{action.icon}</span>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      );
    }

    const getTitle = () => {
      const titles = {
        users: "Members",
        memberships: "Memberships",
        trainers: "Trainers",
        exercises: "Exercises",
        workouts: "Workout Plans",
      };
      return titles[active] || "Management";
    };

    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{getTitle()}</h2>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            <Plus size={18} />
            Add {getTitle()}
          </button>
        </div>

        {error && (
          <p className="bg-red-100 text-red-600 p-3 rounded mb-4">{error}</p>
        )}

        {active === "users" && (
          <MemberTable members={users} onEdit={openEdit} onDelete={handleDelete} />
        )}
        {active === "memberships" && (
          <MembershipTable
            memberships={memberships}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        )}
        {active === "trainers" && (
          <TrainerTable trainers={trainers} onEdit={openEdit} onDelete={handleDelete} />
        )}
        {active === "exercises" && (
          <ExerciseTable exercises={exercises} onEdit={openEdit} onDelete={handleDelete} />
        )}
        {active === "workouts" && (
          <WorkoutTable workouts={workouts} onEdit={openEdit} onDelete={handleDelete} />
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar role={role} active={active} onNavigate={setActive} />

      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's an overview of your gym.</p>
          </div>
          <div className="bg-white px-5 py-3 rounded-lg shadow">👋 Hello, Admin</div>
        </div>

        {renderContent()}
      </main>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`${modalMode === "create" ? "Add" : "Edit"} ${active}`}
      >
        <form onSubmit={handleSubmit}>
          {renderFormFields()}
          {error && (
            <p className="bg-red-100 text-red-600 p-3 rounded mb-4">{error}</p>
          )}
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
            >
              {modalMode === "create" ? "Create" : "Save"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Dashboard;
