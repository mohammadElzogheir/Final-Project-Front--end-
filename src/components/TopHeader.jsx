import React from "react";

export default function TopHeader() {
  return (
    <div className="bg-dark text-white small py-1">
      <div className="container d-flex justify-content-between align-items-center">
        <span>envato<span className="fw-bold">market</span></span>
        <a href="#" className="btn btn-sm btn-success px-3">Buy now</a>
      </div>
    </div>
  );
}
