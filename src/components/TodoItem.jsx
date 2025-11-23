import React from "react";

function TodoItem({ todo, onToggleCompleted, onEditTodo, onDeleteTodo }) {
  const handleCheckboxChange = () => {
    onToggleCompleted(todo.id);
  };

  const handleEditClick = () => {
    onEditTodo(todo);
  };

  const handleDeleteClick = () => {
    onDeleteTodo(todo.id);
  };

  return (
    <li className="todo-item">
      <div className="todo-item-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleCheckboxChange}
        />
        <div className="todo-text">
          <span
            className={
              todo.completed ? "todo-task todo-task-completed" : "todo-task"
            }
          >
            {todo.task}
          </span>
          {todo.dueDate && (
            <span className="todo-due-date">Due: {todo.dueDate}</span>
          )}
        </div>
      </div>
      <div className="todo-item-actions">
        <button
          type="button"
          className="btn btn-small btn-outline"
          onClick={handleEditClick}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-small btn-danger"
          onClick={handleDeleteClick}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
