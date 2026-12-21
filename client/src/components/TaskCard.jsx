import { memo } from "react";
import { Link } from "react-router-dom";

function TaskCard({ task }) {
  const { id, title, subject, priority, status } = task;

  return (
    <div className="task-card">
      <h3>{title}</h3>
      <p>Subject: {subject}</p>
      <span className={`badge badge-${priority}`}>{priority}</span>
      <p>Status: {status}</p>
      <Link to={`/tasks/${id}`}>View</Link>
    </div>
  );
}

export default memo(TaskCard);
