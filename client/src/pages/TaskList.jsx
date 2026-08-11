import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/AxiosInstance";
import Modal from "../components/Modal";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/tasks");
      setTasks(response.data);
    } catch (err) {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingTask) {
        await axiosInstance.put(`/tasks/${editingTask._id}`, formData);
      } else {
        await axiosInstance.post("/tasks", formData);
      }
      setIsModalOpen(false);
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      setError("Failed to save task");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setError("Failed to delete task");
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleView = (id) => {
    navigate(`/tasks/${id}`);
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const filters = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "in-progress", label: "In Progress" },
    { key: "completed", label: "Completed" },
  ];

  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-orange-50 to-pink-50">
      {/* Sidebar */}
      <aside className="w-56 bg-white shadow-md flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b">
            <h1 className="text-lg font-extrabold text-gray-900 truncate">HN Dashboard</h1>
          </div>
          <nav className="p-4 space-y-2">
            <button
              onClick={() => navigate("/dashboard")}
              className="w-full text-left px-3 py-2 rounded-md text-gray-800 font-semibold hover:bg-pink-50"
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate("/tasks")}
              className="w-full text-left px-3 py-2 rounded-md bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold shadow-sm"
            >
              My Tasks
            </button>
          </nav>

          {/* Filters */}
          <div className="px-4 mt-4">
            <p className="text-xs font-bold text-gray-400 uppercase mb-2 px-1">
              Filter by Status
            </p>
            <div className="space-y-1">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium ${
                    filter === f.key
                      ? "bg-pink-100 text-pink-700 font-bold"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t">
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
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">My Tasks</h2>
          <button
            onClick={openCreateModal}
            className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-4 py-2 rounded-md font-bold hover:opacity-90 shadow-sm"
          >
            + New Task
          </button>
        </div>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        {loading ? (
          <p className="text-gray-500">Loading tasks...</p>
        ) : filteredTasks.length === 0 ? (
          <p className="text-gray-500">No tasks in this filter.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onDelete={handleDelete}
                onEdit={handleEdit}
                onView={handleView}
              />
            ))}
          </div>
        )}

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            {editingTask ? "Edit Task" : "New Task"}
          </h3>
          <TaskForm onSubmit={handleFormSubmit} initialData={editingTask || {}} />
        </Modal>
      </main>
    </div>
  );
};

export default TaskList;