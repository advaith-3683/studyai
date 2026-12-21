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

function AddTaskForm() {
  const { addTask } = useContext(TaskContext);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("medium");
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
      await addTask({ title, subject, priority });
      setTitle("");
      setSubject("");
      setPriority("medium");
    } catch (error) {
      setErrors({ form: error.message });
    }
    setSaving(false);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="field">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        {errors.title && <p className="error">{errors.title}</p>}
      </div>

      <div className="field">
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
        />
        {errors.subject && <p className="error">{errors.subject}</p>}
      </div>

      <select value={priority} onChange={(event) => setPriority(event.target.value)}>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button type="submit" disabled={saving}>
        {saving ? "Adding..." : "Add Task"}
      </button>
      {errors.form && <p className="error form-error">{errors.form}</p>}
    </form>
  );
}

export default AddTaskForm;
