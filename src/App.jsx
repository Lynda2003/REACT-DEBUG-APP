import { useState } from "react";
import Counter from "./components/Counter";
import TodoList from "./components/TodoList";
import UserProfile from "./components/UserProfile";
import ProductCard from "./components/ProductCard";
import BugReport from "./components/BugReport";
import "./App.css";

function App() {
  const [tab, setTab] = useState("buggy");

  return (
    <div className="app">
      <header className="app-header">
        <h1>React Debug Lab</h1>
        <p>Débogage avec React Developer Tools</p>
        <nav className="tab-nav">
          <button
            className={`tab-btn ${tab === "buggy" ? "active" : ""}`}
            onClick={() => setTab("buggy")}
          >
            Version Buggée
          </button>
          <button
            className={`tab-btn ${tab === "fixed" ? "active" : ""}`}
            onClick={() => setTab("fixed")}
          >
            Version Corrigée
          </button>
          <button
            className={`tab-btn ${tab === "report" ? "active" : ""}`}
            onClick={() => setTab("report")}
          >
            Rapport de Bugs
          </button>
        </nav>
      </header>

      <main className="app-main">
        {tab === "buggy" && (
          <div>
            <div className="version-banner buggy-banner">
              ⚠️ VERSION BUGGÉE — Inspectez avec React Developer Tools pour voir les problèmes
            </div>
            <div className="grid-layout">
              {}
              <Counter title="Compteur Simple" />
              <TodoList />
              {}
              <UserProfile
                name="Bedhiafi"
                firstName="Chadi"
                age={23}
                email="Chadi.Bedhiafi@example.com"
                avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Marie"
              />
              <ProductCard
                name="Clavier Mécanique"
                price={89.9}
                description="Clavier RGB avec switches Cherry MX Blue"
                inStock={true}
              />
            </div>
          </div>
        )}

        {tab === "fixed" && (
          <div>
            <div className="version-banner fixed-banner">
               VERSION CORRIGÉE — Tous les bugs ont été résolus
            </div>
            <div className="grid-layout">
              <CounterFixed title="Compteur Simple" step={1} />
              <TodoListFixed />
              <UserProfileFixed
                name="Bedhiafi"
                firstName="Chadi"
                age={23}
                email="Chadi.Bedhiafi@example.com"
                avatar="https://api.dicebear.com/7.x/avataaars/svg?seed=Marie"
              />
              <ProductCardFixed
                name="Clavier Mécanique"
                price={89.9}
                description="Clavier RGB avec switches Cherry MX Blue"
                inStock={true}
              />
            </div>
          </div>
        )}

        {tab === "report" && <BugReport />}
      </main>
    </div>
  );
}

function CounterFixed({ title = "Compteur", step = 1 }) {
  const [count, setCount] = useState(0); 

  const increment = () => setCount((prev) => prev + step);
  const decrement = () => setCount((prev) => prev - step);
  const reset = () => setCount(0); 

  return (
    <div className="component-card fixed">
      <h2>{title}</h2>
      <div className="counter-display">
        <p className="count-value">{count}</p>
        <p className="double-value">Double : {count * 2}</p>
      </div>
      <div className="button-group">
        <button onClick={decrement} className="btn btn-danger">− {step}</button>
        <button onClick={reset} className="btn btn-secondary">Réinitialiser</button>
        <button onClick={increment} className="btn btn-primary">+ {step}</button>
      </div>
    </div>
  );
}

function TodoListFixed() {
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
    setTodos([...todos, { id: nextId, text: input, completed: false }]);
    setNextId(nextId + 1);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  
  const filteredTodos = todos.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "active") return !t.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="component-card fixed">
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
        <button onClick={addTodo} className="btn btn-primary">Ajouter</button>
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
        {filteredTodos.map((todo) => (
          
          <li key={todo.id} className={`todo-item ${todo.completed ? "done" : ""}`}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)} className="btn btn-sm btn-danger">✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function UserProfileFixed({ name, firstName, age, email, avatar }) {
  const [showFull, setShowFull] = useState(false);

  return (
    <div className="component-card fixed">
      <h2>Profil Utilisateur</h2>
      {showFull && (
        <div className="avatar-overlay" onClick={() => setShowFull(false)}>
          <img src={avatar} alt="Avatar agrandi" className="avatar-full" />
        </div>
      )}
      <div className="profile-container">
        <img
          src={avatar || "https://via.placeholder.com/100"}
          alt="Avatar"
          className="avatar clickable"
          onClick={() => setShowFull(true)}
          title="Cliquer pour agrandir"
        />
        <div className="profile-info">
          <h3>{firstName} {name}</h3>
          <p>Âge : {age ?? "Non renseigné"}{age ? " ans" : ""}</p>
          <p>Email : {email}</p>
          {age !== undefined && (
            <p className={age >= 18 ? "adult" : "minor"}>
              {age >= 18 ? "✅ Majeur" : "🔒 Mineur"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductCardFixed({ name, price, description, inStock }) {
  const [quantity, setQuantity] = useState(1);

  
  const total = price * quantity;

  const increase = () => setQuantity((q) => q + 1);
  const decrease = () => setQuantity((q) => Math.max(1, q - 1)); 

  const addToCart = () => {
    if (!inStock || quantity < 1) return;
    alert(`Ajouté : ${quantity} × ${name} = ${total.toFixed(2)}€`);
  };

  return (
    <div className={`component-card fixed product-card ${!inStock ? "out-of-stock" : ""}`}>
      <h2>Fiche Produit</h2>
      <div className="product-info">
        <h3>{name}</h3>
        <p className="description">{description}</p>
        <p className="price">Prix unitaire : {price.toFixed(2)}DT</p>
        <p className={`stock-status ${inStock ? "in-stock" : "out-of-stock-text"}`}>
          {inStock ? "✅ En stock" : "❌ Rupture de stock"}
        </p>
      </div>
      <div className="quantity-row">
        <button onClick={decrease} className="btn btn-danger btn-sm">−</button>
        <span className="quantity-display">{quantity}</span>
        <button onClick={increase} className="btn btn-primary btn-sm">+</button>
      </div>
      <p className="total">Total : {total.toFixed(2)}DT</p>
      <button
        onClick={addToCart}
        className="btn btn-primary btn-block"
        disabled={!inStock}
      >
        Ajouter au panier
      </button>
    </div>
  );
}

export default App;
