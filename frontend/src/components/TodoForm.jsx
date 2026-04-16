import React, { useState } from 'react';

function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium');
  const [expanded, setExpanded] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), description: description.trim(), dueDate: dueDate || null, priority });
    setTitle('');
    setDescription('');
    setDueDate('');
    setPriority('medium');
    setExpanded(false);
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="todo-form-main">
        <input
          className="todo-input"
          type="text"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setExpanded(true)}
          required
        />
        <button type="submit" className="btn-primary" disabled={!title.trim()}>
          Add
        </button>
      </div>

      {expanded && (
        <div className="todo-form-extra">
          <textarea
            className="todo-textarea"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
          />
          <div className="todo-form-row">
            <div className="form-group">
              <label htmlFor="due-date">Due Date</label>
              <input
                id="due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}

export default TodoForm;
