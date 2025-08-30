import React from "react";

export default function BlogCard({ post }) {
  const { image, title, excerpt, date = "" } = post;
  return (
    <article className="card h-100 border-0 shadow-sm">
      {image && <img className="card-img-top" src={image} alt={title} loading="lazy" style={{height:180, objectFit:"cover"}} />}
      <div className="card-body d-flex flex-column">
        <small className="text-muted">{date}</small>
        <h5 className="fw-bold mt-1">{title}</h5>
        <p className="text-muted small">{excerpt}</p>
        <div className="mt-auto">
          <button className="btn btn-outline-success btn-sm">Read More</button>
        </div>
      </div>
    </article>
  );
}
