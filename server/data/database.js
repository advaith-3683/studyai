const { createTaskIdGenerator } = require("../utils/taskUtils");

const createDatabase = (sampleData = []) => {
  const generateId = createTaskIdGenerator();
  const rank = { high: 1, medium: 2, low: 3 };
  let tasks = Object.freeze(
    sampleData.map((task) => Object.freeze({ ...task, id: generateId() }))
  );
   const addTask = ({ title, subject, priority = "medium", status = "pending", dueDate = "" }) => {
    const newTask = Object.freeze({ id: generateId(), title, subject, priority, status, dueDate });
    tasks = [...tasks, newTask];
    return newTask;
  };

   const getTask = (taskId) => tasks.find(({ id }) => id === taskId);
   const getAllTasks = ({ status, priority, subject, sortBy, limit } = {}) =>
    tasks
      .filter((task) => !status || task.status === status)
      .filter((task) => !priority || task.priority === priority)
      .filter((task) => !subject || task.subject === subject)
      .sort((a, b) => {
        if (sortBy === "priority") {
          return rank[a.priority] - rank[b.priority];
        }
        if (sortBy) {
          return String(a[sortBy]).localeCompare(String(b[sortBy]));
        }
        return 0;
      })
      .slice(0, limit);
      const updateTask = (taskId, { ...updates }) => {
    const oldTask = getTask(taskId);
    if (!oldTask) {
      return null;
    }
    const newTask = Object.freeze({ ...oldTask, ...updates, id: taskId });
    tasks = tasks.map((task) => (task.id === taskId ? newTask : task));
    return newTask;
  };
  const deleteTask = (taskId) => {
    const found = Boolean(getTask(taskId));
    tasks = tasks.filter(({ id }) => id !== taskId);
    return found;
  };
   return { addTask, getTask, updateTask, deleteTask, getAllTasks };
};
module.exports = { createDatabase };