// TaskCard: shows one task (title, subject, priority badge, status)
function TaskCard({ task }) {
  const { title, subject, priority, status } = task;

  return (
    <div className="task-card">
      <h3>{title}</h3>
      <p>Subject: {subject}</p>
      {/* The class changes the badge color: high, medium or low */}
      <span className={`badge badge-${priority}`}>{priority}</span>
      <p>Status: {status}</p>
    </div>
  );
}

export default TaskCard;
