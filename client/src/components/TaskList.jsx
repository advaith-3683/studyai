import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskCard from "./TaskCard";

function TaskList() {
  const { tasks, filter, search } = useContext(TaskContext);

  const visibleTasks = tasks
    .filter((task) => filter === "all" || task.status === filter)
    .filter((task) => {
      const text = search.toLowerCase();
      return task.title.toLowerCase().includes(text) || task.subject.toLowerCase().includes(text);
    });

  if (visibleTasks.length === 0) {
    return <p>No tasks found.</p>;
  }

  return (
    <div className="task-list">
      {visibleTasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}

export default TaskList;
