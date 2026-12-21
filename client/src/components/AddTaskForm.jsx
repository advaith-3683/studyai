import { useState } from "react";

// AddTaskForm: form to create a new task
function AddTaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = (event) => {
    event.preventDefault(); // stop the page from reloading

    // Do nothing if the title or subject is empty
    if (title.trim() === "" || subject.trim() === "") {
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
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(event) => setSubject(event.target.value)}
      />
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
