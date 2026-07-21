import { useState } from "react";

export default function TaskInput({ addTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");

  const handleSubmit = () => {
    if (!title) return;
    addTask({ title, priority, date: new Date() });
    setTitle("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        className="flex-1 p-2 border rounded"
        placeholder="Add task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select onChange={(e) => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <button onClick={handleSubmit} className="bg-blue-500 text-white px-4">
        Add
      </button>
    </div>
  );
}