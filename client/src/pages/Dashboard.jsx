import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { TaskContext } from "../context/TaskContext";
import AddTaskForm from "../components/AddTaskForm";
import SearchBar from "../components/SearchBar";
import FilterTabs from "../components/FilterTabs";
import TaskList from "../components/TaskList";
import StatsBar from "../components/StatsBar";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

function Dashboard() {
  const { user } = useContext(AuthContext);
  const { tasks, loading, error, refetch } = useContext(TaskContext);

  return (
    <div>
      <h2>Welcome, {user.name}</h2>

      {!loading && !error && <StatsBar />}

      <AddTaskForm />

      {loading && <LoadingSpinner />}

      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && tasks.length === 0 && (
        <EmptyState message="No tasks yet. Add your first task above!" />
      )}

      {!loading && !error && tasks.length > 0 && (
        <>
          <SearchBar />
          <FilterTabs />
          <TaskList />
        </>
      )}
    </div>
  );
}

export default Dashboard;
