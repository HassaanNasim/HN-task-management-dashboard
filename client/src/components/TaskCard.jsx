const TaskCard = ({ task, onDelete, onEdit, onView }) => {
  const statusColors = {
    pending: "bg-gradient-to-r from-amber-400 to-orange-400 text-white",
    "in-progress": "bg-gradient-to-r from-rose-400 to-pink-400 text-white",
    completed: "bg-gradient-to-r from-orange-400 to-rose-500 text-white",
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-4 hover:shadow-lg transition border border-pink-50">
      <div className="flex justify-between items-start gap-2">
        <h3 className="font-bold text-gray-900 break-words">{task.title}</h3>
        <span
          className={`text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap ${statusColors[task.status]}`}
        >
          {task.status}
        </span>
      </div>
      <p className="text-sm text-gray-600 mt-1 break-words">{task.description}</p>

      <div className="flex flex-wrap gap-2 mt-4">
        <button
          onClick={() => onView(task._id)}
          className="text-sm font-semibold px-3 py-1 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200"
        >
          View
        </button>
        <button
          onClick={() => onEdit(task)}
          className="text-sm font-semibold px-3 py-1 rounded-md bg-pink-100 text-pink-700 hover:bg-pink-200"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="text-sm font-semibold px-3 py-1 rounded-md bg-red-100 text-red-700 hover:bg-red-200"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;