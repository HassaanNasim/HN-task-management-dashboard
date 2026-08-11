import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/AxiosInstance";

const Dashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axiosInstance.get("/tasks");
      setTasks(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === "pending").length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const completed = tasks.filter((t) => t.status === "completed").length;

  const stats = [
    {
      label: "Total Tasks",
      value: total,
      color: "from-fuchsia-500 to-pink-500",
    },
    { label: "Pending", value: pending, color: "from-amber-400 to-orange-400" },
    {
      label: "In Progress",
      value: inProgress,
      color: "from-rose-400 to-pink-400",
    },
    {
      label: "Completed",
      value: completed,
      color: "from-orange-400 to-rose-500",
    },
  ];

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-orange-50 to-pink-50">
      {/* Sidebar */}
      {/* Sidebar */}
      <aside className="w-56 bg-gradient-to-b from-rose-950 via-pink-900 to-orange-900 shadow-md flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-white/10">
            <h1 className="text-lg font-extrabold text-white truncate">
              HN Dashboard
            </h1>
          </div>
          <nav className="p-4 space-y-2">
            <button
              onClick={() => navigate("/dashboard")}
              className="w-full text-left px-3 py-2 rounded-md bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold shadow-sm"
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate("/tasks")}
              className="w-full text-left px-3 py-2 rounded-md text-pink-100 font-semibold hover:bg-white/10"
            >
              My Tasks
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 text-white font-bold px-3 py-2 rounded-md hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </aside>
      {/* Main content */}
      <main className="flex-1 p-4 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6 break-words">
          Welcome back!
        </h2>

        {loading ? (
          <p className="text-gray-500">Loading stats...</p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`bg-gradient-to-br ${stat.color} text-white rounded-xl shadow-lg shadow-pink-100 p-5`}
              >
                <p className="text-3xl font-extrabold">{stat.value}</p>
                <p className="text-sm font-semibold opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        )}

        <div
          onClick={() => navigate("/tasks")}
          className="cursor-pointer bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition max-w-sm"
        >
          <h3 className="font-bold text-gray-900 mb-1">My Tasks</h3>
          <p className="text-sm text-gray-600">
            View, create, and manage your tasks
          </p>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
