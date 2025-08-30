import React from "react";


export default function StatsBar({
  items = [
    { label: "Enrolled Students", value: 436 },
    { label: "Academic Programs", value: 266 },
    { label: "Winning Awards", value: 83 },
    { label: "Certified Students", value: 47 },
  ],
  bg = "bg-white",
}) {
  return (
    <section className={`py-4 ${bg}`}>
      <div className="container">
        <div className="row g-3">
          {items.map((it, idx) => (
            <div className="col-12 col-sm-6 col-lg-3" key={idx}>
              <div className="p-4 border rounded-3 shadow-sm text-center h-100">
                <div className="h3 fw-bold mb-1">{it.value}</div>
                <div className="text-muted small">{it.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}