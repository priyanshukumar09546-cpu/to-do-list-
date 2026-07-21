import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input) return;
    setTasks([...tasks, { text: input, done: false }]);
    setInput("");
  };

  const toggle = (i) => {
    const updated = [...tasks];
    updated[i].done = !updated[i].done;
    setTasks(updated);
  };

  const del = (i) => {
    setTasks(tasks.filter((_, index) => index !== i));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>To-Do App 🔥</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>

      {tasks.map((t, i) => (
        <div key={i}>
          <span
            onClick={() => toggle(i)}
            style={{
              textDecoration: t.done ? "line-through" : "none",
              cursor: "pointer",
            }}
          >
            {t.text}
          </span>
          <button onClick={() => del(i)}>❌</button>
        </div>
      ))}
    </div>
  );
}
