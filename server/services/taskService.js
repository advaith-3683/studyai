const { student, tasks } = require("../data/sampleData");
const { createDatabase } = require("../data/database");
const { taskStats } = require("../utils/taskUtils");

const db = createDatabase(tasks);

const withDelay = (operation) => {
  const ms = 200 + Math.floor(Math.random() * 301);
  return new Promise((resolve) => {
    setTimeout(() => resolve(operation()), ms);
  });
};

const getTaskById = async (id) => {
  try {
    if (typeof id !== "string" || id === "") {
      throw new Error("Task id must be a non-empty string");
    }
    const task = await withDelay(() => db.getTask(id));
    if (!task) {
      throw new Error("Task not found");
    }
    return task;
  } catch (error) {
    console.log("getTaskById failed:", error.message);
    throw error;
  }
};


const createTask = async (taskData) => {
  try {
    
    if (!taskData || typeof taskData !== "object") {
      throw new Error("Task data must be an object");
    }
    if (typeof taskData.title !== "string" || taskData.title.trim() === "") {
      throw new Error("Task title is required");
    }
    if (typeof taskData.subject !== "string" || taskData.subject.trim() === "") {
      throw new Error("Task subject is required");
    }
    if (taskData.priority && !["high", "medium", "low"].includes(taskData.priority)) {
      throw new Error("Priority must be high, medium or low");
    }
    return await withDelay(() => db.addTask(taskData));
  } catch (error) {
    console.log("createTask failed:", error.message);
    throw error;
  }
};


const getStudent = async (studentId) => {
  const found = await withDelay(() => (student.id === studentId ? student : undefined));
  if (!found) {
    throw new Error("Student not found");
  }
  return found;
};


const getTasks = async () => {
  return await withDelay(() => db.getAllTasks());
};


const getStats = async () => {
  return await withDelay(() => taskStats(db.getAllTasks()));
};


const getDashboardData = async (studentId) => {
  try {
    if (typeof studentId !== "string" || studentId === "") {
      throw new Error("Student id must be a non-empty string");
    }
    const [studentData, taskList, stats] = await Promise.all([
      getStudent(studentId),
      getTasks(),
      getStats(),
    ]);
    return { student: studentData, tasks: taskList, stats };
  } catch (error) {
    console.log("getDashboardData failed:", error.message);
    throw error;
  }
};

module.exports = { getTaskById, createTask, getDashboardData };