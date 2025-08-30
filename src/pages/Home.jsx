import React from "react";
import { Link } from "react-router-dom";

import Hero from "../components/Hero.jsx";
import Highlights from "../components/Highlights.jsx";
import PopularTopics from "../components/PopularTopics.jsx";
import Achievements from "../components/Achievements.jsx";
import VideoBanner from "../components/VideoBanner.jsx";
import TrustedLogos from "../components/TrustedLogos.jsx";
import SecondaryHero from "../components/SecondaryHero.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import CourseCard from "../components/CourseCard.jsx";
import BlogSection from "../components/BlogSection.jsx";
import SkillsSection from "../components/SkillsSection.jsx";
import PricingCard from "../components/PricingCard.jsx"; 

import { courses } from "../data/courses.js";

export default function Home() {
  const topCourses = courses.slice(0, 6);

  const pricingPlans = [
    {
      name: "Free",
      price: 0,
      period: "/Month",
      yearly: "Upgrade as you need",
      features: [
        "Learn at your own pace",
        "Learn at your own pace",
        "Learn at your own pace",
        "Learn at your own pace",
        "Learn at your own pace",
      ],
    },
    {
      name: "Saver plan",
      price: 29,
      period: "/Month",
      yearly: "$348 Per Year",
      features: [
        "Learn at your own pace",
        "Learn at your own pace",
        "Learn at your own pace",
        "Learn at your own pace",
        "Learn at your own pace",
      ],
    },
    {
      name: "Unlimited plan",
      price: 49,
      period: "/Month",
      yearly: "$588 Per Year",
      features: [
        "Learn at your own pace",
        "Learn at your own pace",
        "Learn at your own pace",
        "Learn at your own pace",
        "Learn at your own pace",
      ],
    },
  ];

  return (
    <>
      <Hero />

      <Highlights />
      <PopularTopics />
      <SkillsSection />

      <section className="py-5">
        <div className="container">
          <SectionHeader eyebrow="POPULAR COURSES" title="Choose Our" accent="Top Courses" />
          <div className="row grid-gap">
            {topCourses.map((c) => (
              <div className="col-12 col-md-6 col-lg-6 mb-3" key={c.id}>
                <CourseCard course={c} />
              </div>
            ))}
          </div>
          <div className="text-center mt-3">
            <Link to="/courses" className="btn btn-success px-4">View All Course</Link>
          </div>
        </div>
      </section>

      <Achievements />

      <VideoBanner caption="Watch how learning with us works" />
      <TrustedLogos />

      <SecondaryHero />

      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Simple Pricing</h2>
          <div className="row g-4">
            {pricingPlans.map((p, i) => (
              <div className="col-12 col-md-4" key={i}>
                <PricingCard plan={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container text-center" style={{ maxWidth: 820 }}>
          <h2 className="fw-bold mb-2">
            Subscribe to our newsletter,<br />We don't make any spam.
          </h2>
          <p className="text-muted mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor enim minim
          </p>

          <form className="d-flex align-items-stretch gap-2 justify-content-center">
            <input
              className="form-control rounded-pill px-4"
              style={{ maxWidth: 520 }}
              placeholder="Enter Your Email Address"
            />
            <button
              type="button"
              className="btn btn-success rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: 48, height: 48 }}
              aria-label="Subscribe"
            >
              <i className="bi bi-send-fill" />
            </button>
          </form>
        </div>
      </section>

      <BlogSection />
    </>
  );
}
