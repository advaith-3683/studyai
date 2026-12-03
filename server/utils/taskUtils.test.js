const { tasks } = require("../data/sampleData");
const { filterTasks, sortTasks, createTaskIdGenerator, taskStats, formatTaskForDisplay } = require("./taskUtils");
console.log(filterTasks(tasks, (task) => task.priority === "high"));
console.log(filterTasks(tasks).length);
console.table(sortTasks(tasks, "priority", "desc"));

const generateId = createTaskIdGenerator();
console.log(generateId());
console.log(generateId());

console.log(taskStats(tasks));

console.log(formatTaskForDisplay(tasks[0]));