import React, { useState, useEffect } from 'react';
import './App.css';
import AuthForm from './components/AuthForm';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // all | active | completed

  useEffect(() => {
    if (token) fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function fetchTasks() {
    setLoading(true);
    setError('');
    try {
      const data = await getTasks(token);
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }

  function handleAuthSuccess({ token: t, user: u }) {
    localStorage.setItem('token', t);
    localStorage.setItem('user', JSON.stringify(u));
    setToken(t);
    setUser(u);
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setUser(null);
    setTasks([]);
  }

  async function handleAddTask(taskData) {
    try {
      const newTask = await createTask(token, taskData);
      setTasks((prev) => [newTask, ...prev]);
    } catch (err) {
      setError(err.message || 'Failed to create task');
    }
  }

  async function handleToggle(id, completed) {
    try {
      const updated = await updateTask(token, id, { completed });
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError(err.message || 'Failed to update task');
    }
  }

  async function handleUpdate(id, data) {
    try {
      const updated = await updateTask(token, id, data);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      setError(err.message || 'Failed to update task');
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(token, id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete task');
    }
  }

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  if (!token) {
    return <AuthForm onSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <h1 className="app-title">My ToDo List</h1>
          <div className="user-info">
            <span className="user-name">{user?.name}</span>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </header>

      <main className="app-main">
        {error && (
          <div className="alert alert-error" role="alert">
            {error}
            <button className="alert-close" onClick={() => setError('')}>x</button>
          </div>
        )}

        <TodoForm onAdd={handleAddTask} />

        <div className="filter-bar">
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              className={`filter-btn${filter === f ? ' active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
          <span className="task-count">
            {tasks.filter((t) => !t.completed).length} remaining
          </span>
        </div>

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TodoList
            tasks={filteredTasks}
            onToggle={handleToggle}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
}

export default App;
