import React from "react";
import Hero from "../components/Hero.jsx";
import StatsBar from "../components/StatsBar.jsx";
import VideoBanner from "../components/VideoBanner.jsx";
import LogoStrip from "../components/LogoStrip.jsx";
import Features from "../components/Features.jsx";
import CourseCard from "../components/CourseCard.jsx";
import { courses } from "../data/courses.js";

export default function Home() {
  const topCourses = courses.slice(0, 6);
  return (
    <>
      <Hero />
      <StatsBar />
      <VideoBanner />
      <LogoStrip />
      <Features />

      <section className="py-5">
        <div className="container">
          <h6 className="text-success fw-semibold mb-1">Popular Courses</h6>
          <h2 className="fw-bold mb-4">Choose Our <span className="text-success">Top Courses</span></h2>

          <div className="row g-4">
            {topCourses.map(c => (
              <div className="col-12 col-md-6 col-lg-4" key={c.id}>
                <CourseCard course={c} />
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <a href="/courses" className="btn btn-success">View All Courses</a>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Simple Pricing</h2>
          <div className="row g-4">
            {[
              { name: "Free", price: 0 },
              { name: "Saver", price: 29 },
              { name: "Unlimited", price: 49 },
            ].map((p, i) => (
              <div className="col-12 col-md-4" key={i}>
                <div className="p-4 rounded-4 shadow-sm bg-white h-100">
                  <h4 className="fw-bold">{p.name} plan</h4>
                  <div className="display-6 mb-3">${p.price}</div>
                  <ul className="text-muted small">
                    <li>Learn at your own pace</li>
                    <li>Access to selected courses</li>
                    <li>Community support</li>
                  </ul>
                  <button className="btn btn-success w-100">Start Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="text-center mb-3">
            <h2 className="fw-bold">Subscribe to our newsletter.</h2>
            <p className="text-muted">We don't make any spam.</p>
          </div>
          <form className="d-flex gap-2 justify-content-center">
            <input className="form-control w-auto" placeholder="Enter your email address" />
            <button className="btn btn-success">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
