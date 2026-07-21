import { useState, useEffect } from "react";

export default function App() {
  const [lists, setLists] = useState(JSON.parse(localStorage.getItem("lists") || "[]"));
  const [listName, setListName] = useState("");
  const [selected, setSelected] = useState(null);
  const [taskInput, setTaskInput] = useState("");

  useEffect(() => {
    localStorage.setItem("lists", JSON.stringify(lists));
  }, [lists]);

  const addList = () => {
    if (!listName) return;
    setLists([...lists, { id: Date.now(), name: listName, tasks: [] }]);
    setListName("");
  };

  const addTask = () => {
    if (!taskInput) return;
    setLists(lists.map(l => {
      if (l.id === selected) {
        return {
          ...l,
          tasks: [...l.tasks, { id: Date.now(), text: taskInput, done: false }]
        };
      }
      return l;
    }));
    setTaskInput("");
  };

  const toggle = (listId, taskId) => {
    setLists(lists.map(l => {
      if (l.id === listId) {
        return {
          ...l,
          tasks: l.tasks.map(t =>
            t.id === taskId ? { ...t, done: !t.done } : t
          )
        };
      }
      return l;
    }));
  };

  const delTask = (listId, taskId) => {
    setLists(lists.map(l => {
      if (l.id === listId) {
        return {
          ...l,
          tasks: l.tasks.filter(t => t.id !== taskId)
        };
      }
      return l;
    }));
  };

  const getProgress = (tasks) => {
    if (tasks.length === 0) return 0;
    return Math.round((tasks.filter(t => t.done).length / tasks.length) * 100);
  };

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: "#0f172a",
      color: "white",
      fontFamily: "Arial"
    }}>

      <div style={{
        width: "250px",
        background: "#1e293b",
        padding: "20px"
      }}>
        <h2>Lists</h2>

        <input
          value={listName}
          onChange={e => setListName(e.target.value)}
          placeholder="New list"
          style={{ width: "100%", marginBottom: "10px" }}
        />
        <button onClick={addList}>Add</button>

        {lists.map(l => (
          <div key={l.id}
            onClick={() => setSelected(l.id)}
            style={{
              padding: "10px",
              marginTop: "10px",
              background: selected === l.id ? "#334155" : "transparent",
              cursor: "pointer"
            }}>
            {l.name}
          </div>
        ))}
      </div>

      <div style={{ flex: 1, padding: "20px" }}>

        {!selected && <h2>Select a list</h2>}

        {lists.filter(l => l.id === selected).map(l => (
          <div key={l.id}>

            <h2>{l.name}</h2>

            <div style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: "conic-gradient(#22c55e " + (getProgress(l.tasks) * 3.6) + "deg, #334155 0deg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "20px"
            }}>
              <span>{getProgress(l.tasks)}%</span>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <input
                value={taskInput}
                onChange={e => setTaskInput(e.target.value)}
                placeholder="Add task"
              />
              <button onClick={addTask}>Add</button>
            </div>

            {l.tasks.map(t => (
              <div key={t.id} style={{
                background: "#334155",
                marginTop: "10px",
                padding: "10px",
                display: "flex",
                justifyContent: "space-between"
              }}>
                <span
                  onClick={() => toggle(l.id, t.id)}
                  style={{
                    textDecoration: t.done ? "line-through" : "none",
                    cursor: "pointer"
                  }}>
                  {t.text}
                </span>

                <button onClick={() => delTask(l.id, t.id)}>X</button>
              </div>
            ))}

          </div>
        ))}

      </div>
    </div>
  );
}
