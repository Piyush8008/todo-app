import React, { useState, useEffect } from "react";

function TodoForm({ onAddTodo, onUpdateTodo, editingTodo, onCancelEdit }) {
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  // Pre-fill fields when editing
  useEffect(() => {
    if (editingTodo) {
      setTask(editingTodo.task || "");
      setDueDate(editingTodo.dueDate || "");
      setError("");
    } else {
      setTask("");
      setDueDate("");
      setError("");
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = task.trim();
    if (!trimmed) {
      setError("Task name cannot be empty.");
      return;
    }

    // Optional: prevent past due dates
    if (dueDate) {
      const selected = new Date(dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        setError("Due date cannot be in the past.");
        return;
      }
    }

    if (editingTodo) {
      onUpdateTodo(editingTodo.id, trimmed, dueDate);
    } else {
      onAddTodo(trimmed, dueDate);
    }

    setTask("");
    setDueDate("");
    setError("");
  };

  const handleCancel = () => {
    setTask("");
    setDueDate("");
    setError("");
    if (onCancelEdit) {
      onCancelEdit();
    }
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="task">Task</label>
          <input
            id="task"
            type="text"
            placeholder="Enter task name"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="dueDate">Due Date</label>
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            min={todayStr}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        {editingTodo && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary">
          {editingTodo ? "Update Task" : "Add Task"}
        </button>
      </div>
    </form>
  );
}

export default TodoForm;
