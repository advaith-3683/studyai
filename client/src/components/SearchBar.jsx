import { useState, useEffect } from "react";

// SearchBar: waits until the user stops typing, then sends the text up
function SearchBar({ onSearch }) {
  const [text, setText] = useState("");

  // Debounce: run 300ms after the last keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(text);
    }, 300);

    // Cleanup: cancel the old timer when the text changes again
    return () => clearTimeout(timer);
  }, [text, onSearch]);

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
