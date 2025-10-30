import React, { useState } from "react";
import "../styles/components.css";

const SearchFilter = ({ onSearch }) => {
  const [term, setTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(term);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search activities..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
      <button type="submit" className="btn-primary">Search</button>
    </form>
  );
};

export default SearchFilter;