import React from "react";

export default function SecondaryHero() {
  return (
    <section className="py-4 py-lg-5">
      <div className="container">
        <div className="secondary-hero p-4 p-lg-5 rounded-4">

          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <div className="text-success fw-semibold small mb-2">
                Best Online Learning Platform
              </div>

              <h2 className="fw-bold mb-3 lh-sm">
                One Platform & Many <span className="text-success">Courses</span> For You
              </h2>

              <p className="text-muted mb-3">
                From blogs to emails to ad copies, auto-generate catchy, original, and
                high-converting copies in popular tones languages.
              </p>

              <ul className="list-unstyled mb-4">
                {[
                  "9/10 Average Satisfaction Rate",
                  "96% Completion Rate",
                  "Friendly Environment & Expert Teacher",
                ].map((t, i) => (
                  <li className="d-flex align-items-start gap-2 mb-2" key={i}>
                    <i className="bi bi-check-circle text-success fs-5"></i>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <button className="btn btn-success">
                EXPLORE OUR COURSES
              </button>
            </div>

            <div className="col-lg-6">
              <div className="sh-grid position-relative">

                <div className="sh-badge shadow-sm">
                  <div className="sh-badge-icon">
                    <i className="bi bi-trophy-fill"></i>
                  </div>
                  <div className="small fw-semibold">We Have 50+<br/>Winning Awards</div>
                </div>

                <div className="sh-card sh-card-lg shadow-sm">
                  <img
                    src="https://i.ibb.co/Pg7yqJ5/hero-girl.jpg"
                    alt="Video"
                    className="img-fluid rounded-3"
                  />
                  <a href="#" className="sh-play">
                    <i className="bi bi-play-fill"></i>
                  </a>
                </div>

                <div className="sh-card sh-card-sm shadow-sm">
                  <img
                    src="https://i.ibb.co/4d1b2rj/hero-guy.jpg"
                    alt="Video"
                    className="img-fluid rounded-3"
                  />
                  <a href="#" className="sh-play sh-play-sm">
                    <i className="bi bi-play-fill"></i>
                  </a>
                </div>

                <div className="sh-card sh-card-sm shadow-sm">
                  <img
                    src="https://i.ibb.co/WvQvGqH/teacher-card.jpg"
                    alt="Trained Teachers"
                    className="img-fluid rounded-3"
                  />
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
