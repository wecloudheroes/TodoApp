const BASE_URL = process.env.REACT_APP_API_URL || '/api';

async function request(path, options = {}) {
  const { headers: extraHeaders, ...restOptions } = options;
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...extraHeaders },
    ...restOptions,
  });
  const data = await res.json();
  if (!res.ok) {
    const msg = data.message || (data.errors && data.errors[0]?.msg) || 'Request failed';
    throw new Error(msg);
  }
  return data;
}

export function register(name, email, password) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
}

export function login(email, password) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function getTasks(token) {
  return request('/tasks', { headers: { Authorization: `Bearer ${token}` } });
}

export function createTask(token, taskData) {
  return request('/tasks', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(taskData),
  });
}

export function updateTask(token, id, data) {
  return request(`/tasks/${id}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
}

export function deleteTask(token, id) {
  return request(`/tasks/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}
