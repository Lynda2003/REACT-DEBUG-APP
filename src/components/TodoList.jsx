import { useState } from "react";

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Apprendre React", completed: false },
    { id: 2, text: "Déboguer avec React DevTools", completed: false },
    { id: 3, text: "Créer un projet complet", completed: true },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [nextId, setNextId] = useState(4);

  const addTodo = () => {
    if (!input.trim()) return;
    todos.push({ id: nextId, text: input, completed: false });
    setTodos(todos);
    setNextId(nextId + 1);
    setInput("");
  };

  const toggleTodo = (id) => {
    const todo = todos.find((t) => t.id === id);
    if (todo) todo.completed = !todo.completed;
    setTodos([...todos]); 
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "completed") return !t.completed; 
    if (filter === "active") return t.completed;     
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="component-card">
      <h2>Liste de Tâches</h2>
      <div className="stats">
        <span>{completedCount} / {todos.length} complétées</span>
      </div>

      <div className="input-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          placeholder="Nouvelle tâche..."
          className="todo-input"
        />
        <button onClick={addTodo} className="btn btn-primary">
          Ajouter
        </button>
      </div>

      <div className="filter-row">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`btn btn-filter ${filter === f ? "active" : ""}`}
          >
            {f === "all" ? "Toutes" : f === "active" ? "Actives" : "Complétées"}
          </button>
        ))}
      </div>

      <ul className="todo-list">
        {filteredTodos.map((todo, index) => ( 
          <li key={index} className={`todo-item ${todo.completed ? "done" : ""}`}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>{todo.text}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="btn btn-sm btn-danger"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
