import React from "react";

export default function TopBar() {
  return (
    <div className="topbar bg-success text-white small">
      <div className="container d-flex flex-wrap justify-content-between align-items-center py-2">
        <div className="d-flex flex-wrap gap-4 align-items-center">
          <span className="d-flex align-items-center gap-2">
            <i className="bi bi-telephone-fill" /> <span>+(456) 6800 37849</span>
          </span>
          <span className="d-flex align-items-center gap-2">
            <i className="bi bi-envelope-fill" /> <span>hello@edusion.com</span>
          </span>
          <span className="d-none d-md-flex align-items-center gap-2">
            <i className="bi bi-clock-history" /> <span>Mon to Sat Open: 9am - 6pm</span>
          </span>
        </div>

        <div className="d-flex align-items-center gap-3">
          <a href="#" className="topbar-social" aria-label="Facebook">
            <i className="bi bi-facebook" />
          </a>
          <a href="#" className="topbar-social" aria-label="Twitter">
            <i className="bi bi-twitter" />
          </a>
          <a href="#" className="topbar-social" aria-label="YouTube">
            <i className="bi bi-youtube" />
          </a>
          <a href="#" className="topbar-social" aria-label="Instagram">
            <i className="bi bi-instagram" />
          </a>
        </div>
      </div>
    </div>
  );
}
