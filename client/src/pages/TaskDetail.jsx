import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/AxiosInstance";

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/tasks/${id}`);
      setTask(response.data);
    } catch (err) {
      setError("Failed to load task");
    } finally {
      setLoading(false);
    }
  };

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-700",
    "in-progress": "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-8">
      <div className="max-w-xl mx-auto">
        <button
          onClick={() => navigate("/tasks")}
          className="mb-4 text-sm text-gray-600 hover:text-gray-900"
        >
          ← Back to Tasks
        </button>

        <div className="bg-white rounded-xl shadow-md p-6">
          {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : !task ? (
            <p className="text-gray-500">Task not found</p>
          ) : (
            <>
              <div className="flex justify-between items-start gap-3 mb-4">
                <h2 className="text-xl font-bold text-gray-800 break-words">
                  {task.title}
                </h2>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${statusColors[task.status]}`}
                >
                  {task.status}
                </span>
              </div>

              <p className="text-gray-600 break-words mb-4">
                {task.description || "No description provided."}
              </p>

              {task.dueDate && (
                <p className="text-sm text-gray-500 mb-2">
                  <span className="font-medium text-gray-700">Due Date:</span>{" "}
                  {new Date(task.dueDate).toLocaleDateString()}
                </p>
              )}

              {task.attachment && (
                <a
                  href={`http://localhost:5000/${task.attachment}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-2 text-sm text-pink-600 font-medium hover:underline"
                >
                  📎 View Attachment
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;