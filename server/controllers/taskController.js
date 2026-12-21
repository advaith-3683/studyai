const { createDatabase } = require("../data/database");
const { tasks } = require("../data/sampleData");

const db = createDatabase(tasks);

const validStatuses = ["pending", "in-progress", "completed"];
const validPriorities = ["high", "medium", "low"];
const validSorts = ["date", "dueDate", "priority", "title"];

const makeError = (message, status) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const getTasks = (req, res) => {
  const { status, priority, sortBy, order } = req.query;

  if (status && !validStatuses.includes(status)) {
    throw makeError("status must be pending, in-progress or completed", 400);
  }
  if (priority && !validPriorities.includes(priority)) {
    throw makeError("priority must be high, medium or low", 400);
  }
  if (sortBy && !validSorts.includes(sortBy)) {
    throw makeError("sortBy must be date, dueDate, priority or title", 400);
  }
  if (order && order !== "asc" && order !== "desc") {
    throw makeError("order must be asc or desc", 400);
  }

  let result = db.getAllTasks({
    status,
    priority,
    sortBy: sortBy === "date" ? "dueDate" : sortBy,
  });

  if (order === "desc") {
    result = [...result].reverse();
  }

  res.json({ success: true, count: result.length, data: result });
};

const getTask = (req, res) => {
  const task = db.getTask(req.params.id);
  if (!task) {
    throw makeError("Task not found", 404);
  }
  res.json({ success: true, data: task });
};

const createTask = (req, res) => {
  const { title, subject, priority, status, dueDate } = req.body;

  const task = db.addTask({
    title: title.trim(),
    subject: subject.trim(),
    priority,
    status,
    dueDate,
  });

  res.status(201).json({ success: true, data: task });
};

const updateTask = (req, res) => {
  const updates = {};
  const { title, subject, priority, status, dueDate } = req.body;

  if (title !== undefined) updates.title = title.trim();
  if (subject !== undefined) updates.subject = subject.trim();
  if (priority !== undefined) updates.priority = priority;
  if (status !== undefined) updates.status = status;
  if (dueDate !== undefined) updates.dueDate = dueDate;

  const task = db.updateTask(req.params.id, updates);
  if (!task) {
    throw makeError("Task not found", 404);
  }
  res.json({ success: true, data: task });
};

const deleteTask = (req, res) => {
  const deleted = db.deleteTask(req.params.id);
  if (!deleted) {
    throw makeError("Task not found", 404);
  }
  res.json({ success: true, message: "Task deleted" });
};

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
