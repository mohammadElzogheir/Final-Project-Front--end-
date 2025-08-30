import React from "react";

export default function BlogSection() {
  const posts = [
    { 
      title: "Professional Mobile Painting and Sculpting", 
      date: "Jun 01, 2024", 
      tag: "Technology",
      image: "https://images.unsplash.com/photo-1581090700227-4c4c30dfd6a0?w=1200&auto=format&fit=crop"
    },
    { 
      title: "Professional Ceramic Moulding for Beginner", 
      date: "May 29, 2024", 
      tag: "Programming",
      image: "https://images.unsplash.com/photo-1581091012184-5c77c87b5bda?w=1200&auto=format&fit=crop"
    },
    { 
      title: "Professional Mobile Painting and Sculpting", 
      date: "Jun 01, 2024", 
      tag: "Technology",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&auto=format&fit=crop"
    },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="mb-3">
          <div className="text-success fw-semibold small">NEWS</div>
          <h2 className="fw-bold">
            Our Latest <span className="text-success">Blogs</span>
          </h2>
        </div>

        <div className="row g-4">
          {posts.map((p, i) => (
            <div className="col-12 col-lg-4" key={i}>
              <article className="rounded-4 bg-white border shadow-sm h-100 overflow-hidden">
                
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-100" 
                  style={{ height: 200, objectFit: "cover" }} 
                />

                <div className="p-3">
                  <div className="small text-muted">
                    {p.date} | <span className="text-success">{p.tag}</span>
                  </div>
                  <h6 className="fw-semibold mt-1">{p.title}</h6>
                  <a href="#" className="small text-success fw-semibold">
                    READ MORE →
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
