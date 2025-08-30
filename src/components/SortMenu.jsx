import React from "react";

export default function SortMenu({ value, onChange }) {
  return (
    <select className="form-select" value={value} onChange={(e) => onChange(e.target.value)} aria-label="Sort courses">
      <option value="date_desc">Release Date (newest first)</option>
      <option value="date_asc">Release Date (oldest first)</option>
      <option value="title_asc">Course Title (a-z)</option>
      <option value="title_desc">Course Title (z-a)</option>
    </select>
  );
}
