import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import AddTaskForm from "../components/AddTaskForm";
import SearchBar from "../components/SearchBar";
import FilterTabs from "../components/FilterTabs";
import TaskList from "../components/TaskList";

function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <AddTaskForm />
      <SearchBar />
      <FilterTabs />
      <TaskList />
    </div>
  );
}

export default Dashboard;
