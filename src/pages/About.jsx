import React from "react";

export default function About() {
  const topTiles = [
    {
      title: "Quality Education",
      text:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor ut labore.",
    },
    {
      title: "Experienced Teachers",
      text:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor ut labore.",
    },
    {
      title: "Delicious Food",
      text:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor ut labore.",
    },
  ];

  const featureCards = [
    { icon: "bi-mortarboard", title: "Learn More Anywhere",
      text: "Learn at your own pace, anytime and anywhere with flexible access." },
    { icon: "bi-patch-check", title: "Expert Instructor",
      text: "Gain knowledge from industry experts with years of experience." },
    { icon: "bi-people", title: "Team Management",
      text: "Collaborate and manage team-based learning effectively." },
    { icon: "bi-journal-text", title: "Course Planing",
      text: "Plan your courses and keep track of your learning goals." },
  ];

  const stats = [
    { icon:"bi-emoji-smile", value:154, label:"Enrolled Students" },
    { icon:"bi-collection", value:94,  label:"Academic Programs" },
    { icon:"bi-headset",     value:29,  label:"Winning Award" },
    { icon:"bi-person",      value:17,  label:"Certified Students" },
  ];

  const instructors = [
    {
      name: "Daniel Miller",
      role: "Logo Expert",
      img: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=1200&auto=format&fit=crop",
      courses: 6, students: 3
    },
    {
      name: "Masum Billah",
      role: "Developer",
      img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=1200&auto=format&fit=crop",
      courses: 8, students: 5
    },
    {
      name: "Kenneth Renteria",
      role: "Marketer",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop",
      courses: 7, students: 6
    },
    {
      name: "Richard Hood",
      role: "UI/UX Designer",
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbea?q=80&w=1200&auto=format&fit=crop",
      courses: 2, students: 8
    },
  ];

  const faqs = [
    { q: "What does it take excellent author?", a: "Great value and so easy to use and saves me so much time! …" },
    { q: "Who will view my content?", a: "Students and members of your organization with access." },
    { q: "What does it take become an author?", a: "Apply, submit portfolio, and get verified by our team." },
    { q: "How to change my password easily?", a: "Go to account settings → security → change password." },
    { q: "How does it create content?", a: "Use our editor and templates to generate content quickly." },
  ];

  return (
    <>
      <section className="about-hero py-5">
        <div className="container text-center">
          <h1 className="fw-bold" style={{ color: "#0b132a" }}>About Us</h1>
          <span className="d-inline-block px-3 py-1 mt-2 rounded-pill small fw-semibold bg-white text-success">
            Home / About Us
          </span>
        </div>
      </section>

      <section className="py-4 tiles-bg">
        <div className="container">
          <div className="row g-4">
            {topTiles.map((it, i) => (
              <div className="col-12 col-lg-4" key={i}>
                <div className="about-tile p-4 rounded-4 bg-white border shadow-sm h-100">
                  <h6 className="fw-bold mb-2">{it.title}</h6>
                  <p className="text-muted small mb-3">{it.text}</p>
                  <button className="btn btn-sm btn-success-subtle text-success fw-semibold rounded-pill">
                    EXPLORE COURSES →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 about-main">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-5 text-center">
              <div className="about-photo-wrap mx-auto position-relative">
                <img
                  src="https://i.ibb.co/d0cD5Zk/teacher.png"
                  alt="Teacher"
                  className="img-fluid about-photo"
                  loading="lazy"
                />
                <span className="shape shape-1" />
                <span className="shape shape-2" />
              </div>
            </div>
            <div className="col-12 col-lg-7">
              <h2 className="fw-bold lh-sm mb-3">
                Learn New Skills To Go{" "}
                <span className="accent-underline text-success">Ahead For Your</span>{" "}
                Career.
              </h2>
              <p className="text-muted mb-2">
                Lorem ipsum dolor sit amet, consectetur notted adipisicing elit sed do
                eiusmod tempor incididunt ut labore et simply. From blogs to emails to ad copies,
                auto-generate catchy, original and high-converting copies in popular tones.
              </p>
              <p className="text-muted">
                Auto-generate catchy original and high-converting copies. From blogs to emails to ad copies auto-generate catchy.
              </p>
              <button className="btn btn-success px-4 rounded-pill">Explore More</button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="mb-2 text-success small fw-semibold">WHY CHOOSE EDUSION</div>
          <h2 className="fw-bold">
            Find The <span className="text-success">Best Features</span> Of Edusion
          </h2>

          <div className="row g-4 mt-1">
            {featureCards.map((f, i) => (
              <div className="col-12 col-md-6 col-lg-3" key={i}>
                <div className="feature-card p-4 rounded-4 h-100">
                  <div className="icon-circle mb-2"><i className={`bi ${f.icon}`} /></div>
                  <h6 className="fw-semibold">{f.title}</h6>
                  <p className="text-muted small mb-0">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-4">
        <div className="container">
          <div className="mb-2 text-success small fw-semibold">SOME FUN FACT</div>
          <h2 className="fw-bold">Our Great <span className="text-success">Achievement</span></h2>

          <div className="row g-3 mt-2">
            {stats.map((s, i)=>(
              <div className="col-12 col-sm-6 col-lg-3" key={i}>
                <div className="stat-tile p-4 rounded-4 bg-white border h-100 d-flex align-items-center gap-3">
                  <div className="stat-ic"><i className={`bi ${s.icon}`} /></div>
                  <div>
                    <div className="h4 fw-bold mb-0">{s.value}</div>
                    <div className="text-muted small">{s.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="mb-2 text-success small fw-semibold">TEAM MEMBER</div>
          <h2 className="fw-bold">
            Our Expert <span className="text-success">Instructors</span>
          </h2>

          <div className="row g-4 mt-1">
            {instructors.map((t, i)=>(
              <div className="col-12 col-md-6 col-lg-3" key={i}>
                <article className="instructor-card rounded-4 bg-white border shadow-sm h-100 overflow-hidden position-relative">
                  <img src={t.img} alt={t.name} className="w-100" style={{height:230, objectFit:"cover"}} />
                  <div className="social-ribbon">
                    <a href="#"><i className="bi bi-facebook" /></a>
                    <a href="#"><i className="bi bi-twitter" /></a>
                    <a href="#"><i className="bi bi-linkedin" /></a>
                  </div>
                  <div className="p-3">
                    <div className="fw-semibold text-success small">{t.role}</div>
                    <h6 className="fw-bold mb-1">{t.name}</h6>
                    <div className="d-flex gap-3 small">
                      <a href="#" className="text-success text-decoration-none">{t.courses} Courses</a>
                      <a href="#" className="text-success text-decoration-none">{t.students} Students</a>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="mb-2 text-success small fw-semibold">FREQUENTLY ASKED QUESTION</div>
          <h2 className="fw-bold">General <span className="text-success">Questions</span></h2>

          <div className="row g-4 mt-1 align-items-start">
            <div className="col-12 col-lg-7">
              <div className="accordion" id="faqAcc">
                {faqs.map((f, i)=>(
                  <div className="accordion-item rounded-3 overflow-hidden mb-2" key={i}>
                    <h2 className="accordion-header">
                      <button className={`accordion-button ${i!==0 ? "collapsed": ""}`} type="button"
                        data-bs-toggle="collapse" data-bs-target={`#fq${i}`}>
                        {f.q}
                      </button>
                    </h2>
                    <div id={`fq${i}`} className={`accordion-collapse collapse ${i===0 ? "show": ""}`} data-bs-parent="#faqAcc">
                      <div className="accordion-body text-muted small">
                        {f.a}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-12 col-lg-5">
              <div className="faq-illustration text-center rounded-4 p-3">
                <img
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop"
                  alt="Student"
                  className="img-fluid rounded-4 border"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-4">
        <div className="container text-center">
          <div className="d-inline-block small px-3 py-2 rounded-pill bg-success-subtle text-success fw-semibold mb-3">
            Trusted Company Around The World!
          </div>
          <div className="d-flex flex-wrap justify-content-center gap-5 opacity-75">
            {["ARCHITECT","BUTHERS","ROSREM","HIPSTERS","BUTHERS"].map((l, i)=>(
              <span key={i} className="text-secondary-emphasis" style={{letterSpacing:1}}>{l}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
