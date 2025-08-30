import React from "react";
import SectionHeader from "./SectionHeader.jsx";

export default function Achievements() {
  const items = [
    { value: 436, label: "Enrolled Students", icon: "bi-emoji-smile", tone: "blue" },
    { value: 266, label: "Academic Programs", icon: "bi-collection", tone: "orange" },
    { value: 83,  label: "Winning Award",    icon: "bi-headset",    tone: "green" },
    { value: 47,  label: "Certified Students",icon: "bi-person",     tone: "pink"  },
  ];

  return (
    <section className="py-5 achievement-wrap">
      <div className="container">

        <SectionHeader
          eyebrow="SOME FUN FACT"
          title="Our Great"
          accent="Achievement"
        />

        <div className="row g-4 mt-2">
          {items.map((it, i) => (
            <div className="col-12 col-sm-6 col-lg-3" key={i}>
              <div className="ach-card shadow-sm">
                <div className={`ach-icon ${it.tone}`}>
                  <i className={`bi ${it.icon}`}></i>
                </div>
                <div>
                  <div className="ach-number">{it.value}</div>
                  <div className="ach-label">{it.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
