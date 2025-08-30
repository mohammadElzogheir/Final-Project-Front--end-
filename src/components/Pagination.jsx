import React from "react";

export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  return (
    <nav className="d-flex justify-content-center">
      <ul className="pagination">
        {pages.map((p) => (
          <li key={p} className={`page-item ${p === current ? "active" : ""}`}>
            <button className="page-link" onClick={() => onChange(p)}>{p}</button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
