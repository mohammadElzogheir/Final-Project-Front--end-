import React from "react";

export default function SectionHeader({ eyebrow, title, accent }) {
  return (
    <header className="mb-3">
      <div className="section-eyebrow">{eyebrow}</div>
      <h2 className="section-title">
        {title} <span className="accent">{accent}</span>
      </h2>
    </header>
  );
}
