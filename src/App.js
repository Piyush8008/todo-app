import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

const LOCAL_STORAGE_KEY = "todos";
const THEME_STORAGE_KEY = "theme";

function App() {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;

    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "dark") return true;
    if (savedTheme === "light") return false;

    // Optional: follow system preference on first load
    if (window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    return false;
  });

  // Load todos from localStorage on first render
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setTodos(parsed);
        }
      } catch (error) {
        console.error("Failed to parse todos from localStorage", error);
      }
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Apply theme & persist it
  useEffect(() => {
    document.body.classList.toggle("dark", isDarkMode);
    localStorage.setItem(THEME_STORAGE_KEY, isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const handleAddTodo = (task, dueDate) => {
    const trimmed = task.trim();
    if (!trimmed) return;

    const newTodo = {
      id: Date.now(),
      task: trimmed,
      dueDate: dueDate || "",
      completed: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleUpdateTodo = (id, updatedTask, updatedDueDate) => {
    const trimmed = updatedTask.trim();
    if (!trimmed) return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, task: trimmed, dueDate: updatedDueDate || "" }
          : todo
      )
    );
    setEditingTodo(null);
  };

  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    if (editingTodo && editingTodo.id === id) {
      setEditingTodo(null);
    }
  };

  const handleToggleCompleted = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleStartEdit = (todo) => {
    setEditingTodo(todo);
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="app">
      <div className="app-container">
        <div className="app-header">
          <h1 className="app-title">Todo List</h1>
          <button
            type="button"
            className="btn btn-icon"
            onClick={toggleDarkMode}
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <TodoForm
          onAddTodo={handleAddTodo}
          onUpdateTodo={handleUpdateTodo}
          editingTodo={editingTodo}
          onCancelEdit={handleCancelEdit}
        />

        <TodoList
          todos={todos}
          onToggleCompleted={handleToggleCompleted}
          onEditTodo={handleStartEdit}
          onDeleteTodo={handleDeleteTodo}
        />
      </div>
    </div>
  );
}

export default App;
