import React from "react";

export default function Contact() {
  return (
    <>
      <section className="contact-hero py-5">
        <div className="container text-center">
          <h1 className="fw-bold" style={{ color: "#0b132a" }}>Contact</h1>
          <span className="d-inline-block px-3 py-1 mt-2 rounded-pill small fw-semibold bg-white text-success">
            Home / Contact
          </span>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4 mb-4 contact-info">
            {[
              {
                icon: "bi-geo-alt",
                title: "Our Location",
                text: "3481 Melrose Place, Beverly Hills, CA 90210",
              },
              {
                icon: "bi-telephone",
                title: "Telephone",
                text: "(+1) 517 397 7100 — (+1) 411 315 8138",
              },
              {
                icon: "bi-envelope",
                title: "Send Email",
                text: "info@example.com — admin@example.com",
              },
            ].map((b, i) => (
              <div className="col-12 col-md-4" key={i}>
                <div className="ci-card p-4 rounded-4 bg-white border shadow-sm h-100 text-center">
                  <div className="ci-ic mb-3">
                    <i className={`bi ${b.icon}`} />
                  </div>
                  <h6 className="fw-bold mb-1">{b.title}</h6>
                  <p className="text-muted small mb-0">{b.text}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="fw-bold text-center mb-3">Send your message.</h2>
          <form className="row g-3 contact-form" onSubmit={(e)=>e.preventDefault()}>
            <div className="col-md-6">
              <label className="form-label" htmlFor="name">Name</label>
              <input id="name" className="form-control contact-input" placeholder="Your name" />
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="email">Your Email</label>
              <input id="email" type="email" className="form-control contact-input" placeholder="name@example.com" />
            </div>
            <div className="col-12">
              <label className="form-label" htmlFor="subject">Your Subject</label>
              <input id="subject" className="form-control contact-input" placeholder="Subject" />
            </div>
            <div className="col-12">
              <label className="form-label" htmlFor="message">Your Message</label>
              <textarea id="message" rows="6" className="form-control contact-input" placeholder="Type your message..." />
            </div>
            <div className="col-12 text-center">
              <button className="btn btn-success rounded-pill px-4" type="submit">Send Message</button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
