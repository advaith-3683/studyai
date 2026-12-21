import TaskCard from "./TaskCard";

// TaskList: shows a TaskCard for every task
function TaskList({ tasks }) {
  // Conditional rendering: message when there are no tasks
  if (tasks.length === 0) {
    return <p>No tasks yet. Add one above!</p>;
  }

  return (
    <div className="task-list">
      {/* key helps React tell the items apart */}
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}

export default TaskList;
