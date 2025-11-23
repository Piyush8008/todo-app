import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, onToggleCompleted, onEditTodo, onDeleteTodo }) {
  if (!todos || todos.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks yet. Add your first task above.</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleCompleted={onToggleCompleted}
          onEditTodo={onEditTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
