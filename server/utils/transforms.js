const toTaskResponse = ({ id, title, subject, status, priority, dueDate } = {}) => ({
  id,
  title,
  subject,
  status,
  priority,
  dueDate: dueDate || "No due date",
});

const toTaskListResponse = ([...tasks] = []) => ({
  count: tasks.length,
  tasks: tasks.map(toTaskResponse),
});
const groupByStatus = ([...tasks] = []) =>
  tasks.reduce((groups, { status, title }) => {
    if (!groups[status]) {
      groups[status] = [];
    }
    groups[status].push(title);
    return groups;
  }, {});

  const getTaskTitle = ({ task } = {}) => task?.title ?? "Task not found";

module.exports = { toTaskResponse, toTaskListResponse, groupByStatus, getTaskTitle };