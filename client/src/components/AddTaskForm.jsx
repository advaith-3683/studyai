import { useState } from "react";

// Checks the form values and returns an object of error messages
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

// AddTaskForm: form to create a new task, with validation
function AddTaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("medium");
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault(); // stop the page from reloading

    // Validate first. If there are errors, show them and stop.
    const newErrors = validate({ title, subject });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    onAddTask({ title, subject, priority });

    // Clear the form
    setTitle("");
    setSubject("");
    setPriority("medium");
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
        {/* Error message shows below the field */}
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
      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTaskForm;
