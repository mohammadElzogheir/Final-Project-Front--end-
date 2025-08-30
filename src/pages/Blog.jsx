import React from "react";
import BlogSection from "../components/BlogSection.jsx";

export default function Blog() {
  return (
    <>
      <section className="py-5 hero-wrapper">
        <div className="container">
          <h1 className="fw-bold">Blog</h1>
          <p className="text-muted">Home / Blog</p>
        </div>
      </section>

      
      <BlogSection />
    </>
  );
}
