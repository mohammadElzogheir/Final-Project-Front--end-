import React from "react";

export default function Hero() {
  return (
    <section className="hero-wrapper py-5">
      <div className="container text-center">
        
        <h1 className="fw-bold display-5 mb-3">
          Get smart{" "}
          <span className="text-success">opportunity for</span>{" "}
          your best future
        </h1>

        
        <p className="text-muted mb-4">
          It is a long established fact that reader will be distracted
          readable content of a page when.
        </p>

        
        <form className="d-flex justify-content-center mb-3">
          <input
            type="text"
            className="form-control rounded-pill me-2"
            style={{ maxWidth: 360 }}
            placeholder="Search Your Course Here"
          />
          <button className="btn btn-success rounded-pill px-4">
            <i className="bi bi-send" /> Search
          </button>
        </form>

        
        <div className="small">
          Popular Topic:{" "}
          <a href="#" className="text-decoration-none text-success fw-semibold">
            Business
          </a>
          ,{" "}
          <a href="#" className="text-decoration-none text-success fw-semibold">
            Data Science
          </a>
          ,{" "}
          <a href="#" className="text-decoration-none text-success fw-semibold">
            Digital Program
          </a>
          ,{" "}
          <a href="#" className="text-decoration-none text-success fw-semibold">
            Finance
          </a>
        </div>
      </div>
    </section>
  );
}
