export default function Filters({ setFilter, setSearch }) {
  return (
    <div className="flex gap-2 mb-4">
      <input
        placeholder="Search..."
        className="border p-2"
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={() => setFilter("all")}>All</button>
      <button onClick={() => setFilter("completed")}>Completed</button>
      <button onClick={() => setFilter("pending")}>Pending</button>
    </div>
  );
}