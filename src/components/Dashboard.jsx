export default function Dashboard({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total ? (completed / total) * 100 : 0;

  return (
    <div className="mb-4 p-4 bg-white dark:bg-gray-800 rounded shadow">
      <p>Total: {total}</p>
      <p>Completed: {completed}</p>
      <p>Pending: {total - completed}</p>

      <div className="w-full bg-gray-300 h-2 mt-2">
        <div
          className="bg-green-500 h-2"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}