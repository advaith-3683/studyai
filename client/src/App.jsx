import { useState } from "react";
import Header from "./components/Header";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  // The list of tasks lives here
  const [tasks, setTasks] = useState([]);

  // Adds a new task (passed to AddTaskForm as a prop)
  const addTask = ({ title, subject, priority }) => {
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      subject: subject.trim(),
      priority,
      status: "pending",
    };
    setTasks([...tasks, newTask]);
  };

  return (
    <div>
      <Header />
      <main className="container">
        <AddTaskForm onAddTask={addTask} />
        <TaskList tasks={tasks} />
      </main>
    </div>
  );
}

export default App;
