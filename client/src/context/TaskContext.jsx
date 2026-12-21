import { createContext, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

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

  const updateTask = (id, updates) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, ...updates, title: updates.title.trim(), subject: updates.subject.trim() }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, updateTask, deleteTask, filter, setFilter, search, setSearch }}
    >
      {children}
    </TaskContext.Provider>
  );
}
