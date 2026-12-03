const filterTasks = (tasks, criteria = () => true) => {
  if (!Array.isArray(tasks) || typeof criteria !== "function") {
    throw new Error("Invalid input");
  }
  return tasks.filter(criteria);
}
const sortTasks = (tasks, key = "dueDate", order = "asc") => {
  const validKeys = ["priority", "dueDate", "title"];
  const validOrders = ["asc", "desc"];
  if (!Array.isArray(tasks) || !validKeys.includes(key) || !validOrders.includes(order)) {
    throw new Error("Invalid input");
  }
  const priorityRank = { low: 1, medium: 2, high: 3 };
  return [...tasks].sort((a, b) => {
    let result;
    if (key === "priority") {
      result = priorityRank[a.priority] - priorityRank[b.priority];
    } else {
      result = a[key].localeCompare(b[key]);
    }
    return order === "asc" ? result : -result;
  });
};
const createTaskIdGenerator = () => {
    let count = 0;
    return () => {
        count++;
        return `task-${String(count).padStart(3, "0")}`;
    };
};
const taskStats = (tasks = []) => {
  if (!Array.isArray(tasks)) {
    throw new Error("Invalid input");
  }

  const byStatus = {};
  const byPriority = {};

  for (const task of tasks) {
    byStatus[task.status] = (byStatus[task.status] || 0) + 1;
    byPriority[task.priority] = (byPriority[task.priority] || 0) + 1;
  }

  return { byStatus, byPriority };
};

const formatTaskForDisplay = (task) => {
  if (!task) {
    throw new Error("Invalid input");
  }
  return `[${task.status}] ${task.title} (${task.subject}) - Priority: ${task.priority}, Due: ${task.dueDate}`;
};

module.exports = { filterTasks, sortTasks, createTaskIdGenerator, taskStats, formatTaskForDisplay };
