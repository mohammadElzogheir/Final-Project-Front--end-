import React from "react";

export default function PopularTopics() {
  const cats = [
    { name: "Business", count: 1, icon: "briefcase" },
    { name: "Data Science", count: 1, icon: "cpu" },
    { name: "Digital Program", count: 2, icon: "grid" },
    { name: "Finance", count: 2, icon: "wallet2" },
    { name: "Modern Physics", count: 3, icon: "stars" },
    { name: "UI/UX Design", count: 3, icon: "palette" },
  ];

  return (
    <section className="py-5">
      <div className="container">
        <div className="mb-3">
          <div className="text-success fw-semibold small">START LEARNING</div>
          <h2 className="fw-bold mb-0">
            Popular <span className="text-success">Topics To Learn</span> From Today.
          </h2>
        </div>

        <div className="row g-4">
          {cats.map((c, i) => (
            <div className="col-12 col-md-6 col-lg-4" key={i}>
              <div className="topic-card p-3 d-flex align-items-center gap-3 bg-white rounded-4 border shadow-sm">
                <div className="icon-circle text-success">
                  <i className={`bi bi-${c.icon}`} />
                </div>
                <div>
                  <div className="fw-semibold">{c.name}</div>
                  <div className="small text-success">{c.count} Courses</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
