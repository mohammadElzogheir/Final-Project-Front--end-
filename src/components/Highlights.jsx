import React from "react";

export default function Highlights() {
  const items = [
    {
      title: "Quality Education",
      text:
        "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.",
    },
    {
      title: "Experienced Teachers",
      text:
        "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.",
    },
    {
      title: "Delicious Food",
      text:
        "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore.",
    },
  ];

  return (
    <section className="py-4">
      <div className="container">
        <div className="row g-0 rounded-4 overflow-hidden shadow-sm bg-white">
          {items.map((it, i) => (
            <div className="col-12 col-lg-4 border-0" key={i}
                 style={{borderRight: i !== 2 ? "1px solid var(--line)" : "none"}}>
              <div className="p-4 h-100">
                <h6 className="fw-bold mb-2">{it.title}</h6>
                <p className="text-muted small mb-3">{it.text}</p>
                <button className="btn btn-sm btn-success-subtle text-success fw-semibold rounded-pill">
                  EXPLORE COURSES <span className="ms-1">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
