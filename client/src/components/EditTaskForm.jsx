import { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function validate({ title, subject }) {
  const errors = {};

  if (title.trim() === "") {
    errors.title = "Title is required.";
  } else if (title.trim().length > 50) {
    errors.title = "Title must be 50 characters or less.";
  }

  if (subject.trim() === "") {
    errors.subject = "Subject is required.";
  }

  return errors;
}

function EditTaskForm({ task, onDone }) {
  const { updateTask } = useContext(TaskContext);
  const [title, setTitle] = useState(task.title);
  const [subject, setSubject] = useState(task.subject);
  const [priority, setPriority] = useState(task.priority);
  const [status, setStatus] = useState(task.status);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newErrors = validate({ title, subject });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSaving(true);
    try {
      await updateTask(task.id, { title, subject, priority, status });
      onDone();
    } catch (error) {
      setErrors({ form: error.message });
      setSaving(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="field">
        <input type="text" value={title} onChange={(event) => setTitle(event.target.value)} />
        {errors.title && <p className="error">{errors.title}</p>}
      </div>

      <div className="field">
        <input type="text" value={subject} onChange={(event) => setSubject(event.target.value)} />
        {errors.subject && <p className="error">{errors.subject}</p>}
      </div>

      <select value={priority} onChange={(event) => setPriority(event.target.value)}>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <select value={status} onChange={(event) => setStatus(event.target.value)}>
        <option value="pending">Pending</option>
        <option value="in-progress">In-Progress</option>
        <option value="completed">Completed</option>
      </select>

      <button type="submit" disabled={saving}>
        {saving ? "Saving..." : "Save"}
      </button>
      <button type="button" onClick={onDone}>Cancel</button>
      {errors.form && <p className="error form-error">{errors.form}</p>}
    </form>
  );
}

export default EditTaskForm;
