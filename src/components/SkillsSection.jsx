import React from "react";

export default function SkillsSection() {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 text-center mb-4 mb-lg-0">
            <img
  src="https://i.ibb.co/d0cD5Zk/teacher.png"
  alt="Teacher"
  className="img-fluid"
/>

          </div>

          {/* النص */}
          <div className="col-lg-6">
            <h2 className="fw-bold mb-3">
              Learn New Skills To Go{" "}
              <span className="text-success">Ahead For Your</span> Career.
            </h2>
            <p className="text-muted">
              Lorem ipsum dolor sit amet, consectetur notted adipisicing elit
              sed do eiusmod tempor incididunt ut labore et simply.
            </p>
            <p className="text-muted">
              Auto-generate catchy original and high-converting copies in
              popular tones languages. From blogs to emails to ad copies.
            </p>
            <button className="btn btn-success px-4">Explore More</button>
          </div>
        </div>
      </div>
    </section>
  );
}
