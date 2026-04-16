import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ tasks, onToggle, onUpdate, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty-state">No tasks here. Add one above!</p>;
  }

  return (
    <ul className="todo-list" aria-label="Task list">
      {tasks.map((task) => (
        <TodoItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;
