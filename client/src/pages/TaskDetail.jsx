import { useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";
import EditTaskForm from "../components/EditTaskForm";

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, deleteTask } = useContext(TaskContext);
  const [editing, setEditing] = useState(false);

  const task = tasks.find((t) => String(t.id) === id);

  if (!task) {
    return (
      <div>
        <p>Task not found.</p>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    navigate("/dashboard");
  };

  return (
    <div>
      <Link to="/dashboard">Back to Dashboard</Link>
      <h2>{task.title}</h2>
      <p>Subject: {task.subject}</p>
      <span className={`badge badge-${task.priority}`}>{task.priority}</span>
      <p>Status: {task.status}</p>

      {editing ? (
        <EditTaskForm task={task} onDone={() => setEditing(false)} />
      ) : (
        <div>
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={handleDelete}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default TaskDetail;
