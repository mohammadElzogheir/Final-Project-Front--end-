import React from "react";

export default function PricingCard({ plan }) {
  const {
    name,
    price,
    period = "/Month",
    yearly,                 // نص رابط صغير مثل: $348 Per Year
    features = [],          // قائمة المزايا (مع أيقونة ✅)
    cta = "Start Now",
  } = plan;

  return (
    <div className="pricing-card p-4 rounded-4 h-100">
      <h6 className="fw-bold mb-1">{name}</h6>

      <div className="display-6 fw-bold text-dark mb-0">${price}</div>
      <div className="small text-muted">{period}</div>

      {yearly && (
        <div className="small mb-3">
          <a href="#" className="text-success fw-semibold">{yearly}</a>
        </div>
      )}

      <ul className="list-unstyled mb-4">
        {features.map((f, i) => (
          <li key={i} className="d-flex align-items-center gap-2 mb-2 text-muted">
            <i className="bi bi-check-circle-fill text-success" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <button type="button" className="btn btn-success w-100 rounded-3">
        {cta}
      </button>

      <div className="pricing-corner" />
    </div>
  );
}
