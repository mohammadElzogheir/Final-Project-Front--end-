import React from "react";


export default function LogoStrip({
  title = "Trusted Company Around The World!",
  logos = [
    { src: "https://dummyimage.com/140x40/ddd/555&text=ARCHITECT", alt: "Architect" },
    { src: "https://dummyimage.com/140x40/ddd/555&text=BUTHERS", alt: "Buthers" },
    { src: "https://dummyimage.com/140x40/ddd/555&text=ROSREM", alt: "Rosrem" },
    { src: "https://dummyimage.com/140x40/ddd/555&text=HIPSTERS", alt: "Hipsters" },
  ],
}) {
  return (
    <section className="py-4">
      <div className="container">
        <div className="p-3 p-md-4 rounded-4 text-center bg-success-subtle">
          <p className="mb-3 fw-semibold text-success">{title}</p>
          <div className="d-flex flex-wrap justify-content-center gap-4">
            {logos.map((l, i) => (
              <img
                key={i}
                src={l.src}
                alt={l.alt}
                className="opacity-75"
                style={{ height: 40, objectFit: "contain" }}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
