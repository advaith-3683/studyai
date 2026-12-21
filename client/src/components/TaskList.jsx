import TaskCard from "./TaskCard";

// TaskList: shows a TaskCard for every task
function TaskList({ tasks, onEdit }) {
  // Conditional rendering: message when there are no tasks to show
  if (tasks.length === 0) {
    return <p>No tasks found.</p>;
  }

  return (
    <div className="task-list">
      {/* key helps React tell the items apart */}
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEdit} />
      ))}
    </div>
  );
}

export default TaskList;
