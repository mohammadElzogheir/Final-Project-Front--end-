import React from "react";

export default function TrustedLogos({
  title = "Trusted Company Around The World!",
  names = ["nexeon", "ARCHITECT", "BUTHERS", "ROSREM", "HIPSTERS"],
}) {
  return (
    <section className="py-4">
      <div className="container text-center">
        <div className="logo-pill mx-auto mb-3">{title}</div>

        <div className="d-flex flex-wrap justify-content-center align-items-center gap-5 logo-text-row">
          {names.map((n, i) => (
            <span className="logo-text-item" key={i}>
              {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
