import React from "react";

function SearchBar({ value, onChange }) {
  return (
    <div style={{ margin: "20px 0" }}>
      <input
        type="text"
        placeholder="🔍 Search Reminder..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}

export default SearchBar;