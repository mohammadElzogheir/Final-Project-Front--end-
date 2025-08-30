import React from "react";

export default function NewsletterForm({
  title = "Subscribe to our newsletter.",
  subtitle = "We don't make any spam.",
  placeholder = "Enter your email address",
  button = "Subscribe",
}) {
  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-3">
          <h2 className="fw-bold">{title}</h2>
          <p className="text-muted">{subtitle}</p>
        </div>
        <form className="d-flex flex-wrap gap-2 justify-content-center">
          <input className="form-control" style={{maxWidth: 360}} placeholder={placeholder} />
          <button className="btn btn-success">{button}</button>
        </form>
      </div>
    </section>
  );
}
