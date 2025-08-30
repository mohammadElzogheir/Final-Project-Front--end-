import React from "react";

export default function CourseCard({ course }) {
  const {
    title,
    category,
    
    thumbnail,
    isFree,
    price,
    lessons,
    duration,
    rating,
    level,
  } = course;

  return (
    <article className="course-card h-100">
      <div className="position-relative">
        <img
          src={thumbnail}
          alt={`${title} cover`}
          className="course-thumb"
          loading="lazy"
        />

        
        <span className={`course-pill ${isFree ? "free" : "price"}`}>
          {isFree ? "Free" : `$${price}`}
        </span>
      </div>

      <div className="p-3">
        <small className="text-success fw-semibold">{category}</small>
        <h3 className="h6 fw-bold mt-1 mb-2">{title}</h3>

        <div className="course-meta mb-1">
          <span><i className="bi bi-collection-play" /> {lessons} Lessons</span>
          <span><i className="bi bi-clock" /> {duration}</span>
        </div>
        <div className="course-meta">
          <span><i className="bi bi-star-fill" /> {Number(rating).toFixed(2)}</span>
          <span><i className="bi bi-mortarboard" /> {level}</span>
        </div>
      </div>
    </article>
  );
}
