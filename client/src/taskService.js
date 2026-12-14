// Task service: uses the API functions from api.js
import { getTasks, createTask, updateTask, deleteTask } from "./api.js";

// Get all tasks
export const fetchTasks = () => getTasks();

// Check the data first, then create the task
export const addTask = (data) => {
  if (!data || !data.title || data.title.trim() === "") {
    throw new Error("Task title is required");
  }
  return createTask(data);
};

// Mark a task as completed or pending
export const setTaskCompleted = (id, completed) => {
  return updateTask(id, { status: completed ? "completed" : "pending" });
};

// Remove a task
export const removeTask = (id) => deleteTask(id);
