import { useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";
import useFetch from "../hooks/useFetch";
import * as taskService from "../services/taskService";
import EditTaskForm from "../components/EditTaskForm";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { deleteTask } = useContext(TaskContext);
  const { data: task, loading, error, refetch } = useFetch(() => taskService.getTaskById(id), [id]);
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteTask(task.id);
      navigate("/dashboard");
    } catch (err) {
      setDeleteError(err.message);
      setDeleting(false);
    }
  };

  const handleDone = () => {
    setEditing(false);
    refetch();
  };

  if (loading && !task) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div>
        <ErrorMessage message={error} />
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/dashboard">Back to Dashboard</Link>
      <h2>{task.title}</h2>
      <p>Subject: {task.subject}</p>
      <span className={`badge badge-${task.priority}`}>{task.priority}</span>
      <p>Status: {task.status}</p>

      {editing ? (
        <EditTaskForm task={task} onDone={handleDone} />
      ) : (
        <div>
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={handleDelete} disabled={deleting}>
            {deleting ? "Deleting..." : "Delete"}
          </button>
          {deleteError && <p className="error">{deleteError}</p>}
        </div>
      )}
    </div>
  );
}

export default TaskDetail;
