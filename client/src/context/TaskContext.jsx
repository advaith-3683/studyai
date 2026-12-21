import { createContext, useState } from "react";
import useFetch from "../hooks/useFetch";
import * as taskService from "../services/taskService";

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const { data, loading, error, refetch } = useFetch(taskService.getTasks);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const tasks = data || [];

  const addTask = async (newTask) => {
    await taskService.createTask(newTask);
    refetch();
  };

  const updateTask = async (id, updates) => {
    await taskService.updateTask(id, updates);
    refetch();
  };

  const deleteTask = async (id) => {
    await taskService.deleteTask(id);
    refetch();
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading: loading && data === null,
        error,
        refetch,
        addTask,
        updateTask,
        deleteTask,
        filter,
        setFilter,
        search,
        setSearch,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}
