import { useState, useEffect, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function SearchBar() {
  const { setSearch } = useContext(TaskContext);
  const [text, setText] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(text);
    }, 300);

    return () => clearTimeout(timer);
  }, [text, setSearch]);

  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Search tasks..."
      value={text}
      onChange={(event) => setText(event.target.value)}
    />
  );
}

export default SearchBar;
