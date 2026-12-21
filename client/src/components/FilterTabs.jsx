// FilterTabs: buttons to show All, Pending, In-Progress or Completed tasks
const tabs = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "In-Progress", value: "in-progress" },
  { label: "Completed", value: "completed" },
];

function FilterTabs({ filter, onFilterChange }) {
  return (
    <div className="filter-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          className={filter === tab.value ? "tab active" : "tab"}
          onClick={() => onFilterChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;
