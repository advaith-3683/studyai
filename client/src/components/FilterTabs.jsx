import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const tabs = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In-Progress", value: "in-progress" },
  { label: "Completed", value: "completed" },
];

function FilterTabs() {
  const { filter, setFilter } = useContext(TaskContext);

  return (
    <div className="filter-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          className={filter === tab.value ? "tab active" : "tab"}
          onClick={() => setFilter(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;
