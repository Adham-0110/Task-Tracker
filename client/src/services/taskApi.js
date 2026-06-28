import axios from 'axios';

// Fetch Base_URL from .env file 
const BASE_URL = import.meta.env.VITE_API_URL || '/api/tasks';

// Fetch all tasks. Pass an object of query params (search, status, priority, sort).
export const getTasks = (params) => axios.get(BASE_URL, { params });

// Fetch dashboard statistics (total, todo, in-progress, done, overdue)
export const getStats = () => axios.get(`${BASE_URL}/stats`);

// Create a new task. data = { title, description, status, priority, dueDate }
export const createTask = (data) => axios.post(BASE_URL, data);

// Update an existing task by its MongoDB _id
export const updateTask = (id, data) => axios.put(`${BASE_URL}/${id}`, data);

// Delete a task by its MongoDB _id
export const deleteTask = (id) => axios.delete(`${BASE_URL}/${id}`);
