import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function StatsBar() {
  const { tasks } = useContext(TaskContext);

  const pending = tasks.filter((task) => task.status === "pending").length;
  const inProgress = tasks.filter((task) => task.status === "in-progress").length;
  const completed = tasks.filter((task) => task.status === "completed").length;

  return (
    <div className="stats-bar">
      <div>Total: {tasks.length}</div>
      <div>Pending: {pending}</div>
      <div>In-Progress: {inProgress}</div>
      <div>Completed: {completed}</div>
    </div>
  );
}

export default StatsBar;
