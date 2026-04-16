import React, { useState } from 'react';

const PRIORITY_LABELS = { low: 'Low', medium: 'Medium', high: 'High' };

function TodoItem({ task, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description || '');
  const [editDue, setEditDue] = useState(task.dueDate ? task.dueDate.split('T')[0] : '');
  const [editPriority, setEditPriority] = useState(task.priority || 'medium');

  function handleSave() {
    if (!editTitle.trim()) return;
    onUpdate(task._id, {
      title: editTitle.trim(),
      description: editDesc.trim(),
      dueDate: editDue || null,
      priority: editPriority,
    });
    setEditing(false);
  }

  function handleCancel() {
    setEditTitle(task.title);
    setEditDesc(task.description || '');
    setEditDue(task.dueDate ? task.dueDate.split('T')[0] : '');
    setEditPriority(task.priority || 'medium');
    setEditing(false);
  }

  const formattedDue = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    : null;

  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();

  return (
    <li className={`todo-item priority-${task.priority}${task.completed ? ' completed' : ''}`}>
      {editing ? (
        <div className="todo-edit">
          <input
            className="todo-input"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            autoFocus
          />
          <textarea
            className="todo-textarea"
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
            rows={2}
            placeholder="Description"
          />
          <div className="todo-form-row">
            <div className="form-group">
              <label>Due Date</label>
              <input type="date" value={editDue} onChange={(e) => setEditDue(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div className="todo-actions">
            <button className="btn-primary btn-sm" onClick={handleSave}>Save</button>
            <button className="btn-secondary btn-sm" onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      ) : (
        <div className="todo-content">
          <input
            type="checkbox"
            className="todo-checkbox"
            checked={task.completed}
            onChange={() => onToggle(task._id, !task.completed)}
            aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
          />
          <div className="todo-body">
            <span className="todo-title">{task.title}</span>
            {task.description && <p className="todo-description">{task.description}</p>}
            <div className="todo-meta">
              <span className={`priority-badge priority-${task.priority}`}>
                {PRIORITY_LABELS[task.priority]}
              </span>
              {formattedDue && (
                <span className={`due-date${isOverdue ? ' overdue' : ''}`}>
                  {isOverdue ? 'Overdue: ' : 'Due: '}{formattedDue}
                </span>
              )}
            </div>
          </div>
          <div className="todo-actions">
            <button
              className="btn-icon"
              onClick={() => setEditing(true)}
              aria-label="Edit task"
              title="Edit"
            >
              Edit
            </button>
            <button
              className="btn-icon btn-danger"
              onClick={() => onDelete(task._id)}
              aria-label="Delete task"
              title="Delete"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

export default TodoItem;
