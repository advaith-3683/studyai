import { useState, useEffect } from "react";
import Header from "./components/Header";
import AddTaskForm from "./components/AddTaskForm";
import EditTaskForm from "./components/EditTaskForm";
import SearchBar from "./components/SearchBar";
import FilterTabs from "./components/FilterTabs";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false); // true after tasks are read from localStorage
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);

  // Load tasks from localStorage when the app first opens
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  // Save tasks to localStorage every time they change
  useEffect(() => {
    // Wait until loading is done, so we don't overwrite saved tasks with an empty list
    if (isLoaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  // Adds a new task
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

  // Updates one task, keeping the others the same
  const updateTask = (id, updates) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, ...updates, title: updates.title.trim(), subject: updates.subject.trim() }
          : task
      )
    );
    setEditingId(null);
  };

  // Apply the status filter, then the search
  const visibleTasks = tasks
    .filter((task) => filter === "all" || task.status === filter)
    .filter((task) => {
      const text = searchTerm.toLowerCase();
      return task.title.toLowerCase().includes(text) || task.subject.toLowerCase().includes(text);
    });

  const editingTask = tasks.find((task) => task.id === editingId);

  return (
    <div>
      <Header />
      <main className="container">
        {/* Show the edit form while editing, otherwise the add form */}
        {editingTask ? (
          <EditTaskForm
            key={editingTask.id}
            task={editingTask}
            onSave={updateTask}
            onCancel={() => setEditingId(null)}
          />
        ) : (
          <AddTaskForm onAddTask={addTask} />
        )}

        <SearchBar onSearch={setSearchTerm} />
        <FilterTabs filter={filter} onFilterChange={setFilter} />
        <TaskList tasks={visibleTasks} onEdit={setEditingId} />
      </main>
    </div>
  );
}

export default App;
