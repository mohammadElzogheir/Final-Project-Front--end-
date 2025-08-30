import React from "react";

export default function Features({
  title = "Why Choose EduVision",
  subtitle = "Find The Best Features Of EduVision",
  features = [
    {
      title: "Learn More Anywhere",
      text: "Learn at your own pace, anytime and anywhere with flexible access.",
    },
    {
      title: "Expert Instructor",
      text: "Gain knowledge from industry experts with years of teaching experience.",
    },
    {
      title: "Team Management",
      text: "Collaborate and manage team-based learning effectively.",
    },
  ],
}) {
  return (
    <section className="py-5 bg-white">
        <div className="container text-center">
            <h6 className="text-success fw-semibold mb-1">{title}</h6>
             <h2 className="fw-bold mb-4">{subtitle}</h2>

         <div className="row g-4">
             {features.map((f, i) => (
         <div className="col-12 col-md-4" key={i}>
        <div className="p-4 border rounded-4 shadow-sm h-100 features-card bg-white">
            <h5 className="fw-semibold mb-2">{f.title}</h5>
            <p className="text-muted small mb-0">{f.text}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
        </section>

  );
}
