export default function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className="p-3 bg-white dark:bg-gray-800 rounded shadow flex justify-between mb-2">
      <div>
        <h2 className={`${task.completed ? "line-through" : ""}`}>
          {task.title}
        </h2>
        <span className={`text-sm ${
          task.priority === "High" ? "text-red-500" :
          task.priority === "Medium" ? "text-yellow-500" :
          "text-green-500"
        }`}>
          {task.priority}
        </span>
      </div>

      <div className="flex gap-2">
        <button onClick={() => toggleTask(task.id)}>✔</button>
        <button onClick={() => deleteTask(task.id)}>❌</button>
      </div>
    </div>
  );
}