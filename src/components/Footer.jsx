import React from "react";

export default function Footer() {
  return (
    <footer className="pt-5" style={{background:"#11244d", color:"#c9d3e6"}}>
      <div className="container">
        <div className="row gy-4">
          <div className="col-12 col-md-4 col-lg-4">
            <h5 className="fw-bold text-white">Edusion</h5>
            <p className="small mb-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae risus nec dui venenatis dignissim.
            </p>
            <div className="small">CONNECT WITH:</div>
            <div className="d-flex gap-3 mt-2">
              <i className="bi bi-facebook" />
              <i className="bi bi-instagram" />
              <i className="bi bi-github" />
              <i className="bi bi-pinterest" />
            </div>
          </div>

          <div className="col-6 col-md-2 col-lg-2">
            <h6 className="text-white mb-3">Courses</h6>
            <ul className="list-unstyled small footer-links">
              <li>Creative Writing</li>
              <li>Digital Marketing</li>
              <li>SEO Business</li>
              <li>Social Marketing</li>
              <li>Graphic Design</li>
              <li>Website Development</li>
            </ul>
          </div>

          <div className="col-6 col-md-2 col-lg-2">
            <h6 className="text-white mb-3">Company</h6>
            <ul className="list-unstyled small footer-links">
              <li>About Us</li>
              <li>Knowledge Base</li>
              <li>Affiliate Program</li>
              <li>Community</li>
              <li>Market API</li>
              <li>Support Team</li>
            </ul>
          </div>

          <div className="col-12 col-md-4 col-lg-4">
            <h6 className="text-white mb-3">Contact Info</h6>
            <ul className="list-unstyled small footer-links">
              <li className="mb-2"><i className="bi bi-telephone text-success me-2"/> Phone Number<br/><span className="text-white">+88 457 845 695</span></li>
              <li className="mb-2"><i className="bi bi-envelope text-success me-2"/> Email Address<br/><span className="text-white">example@yourmail.com</span></li>
              <li className="mb-2"><i className="bi bi-geo-alt text-success me-2"/> Location<br/><span className="text-white">California, USA</span></li>
            </ul>
          </div>
        </div>

        <hr style={{borderColor:"#21345f", opacity:.4}} className="my-4"/>

        <div className="d-flex flex-wrap justify-content-between small" style={{color:"#a8b3c8"}}>
          <div>© 2025 Edusion. All Rights Reserved</div>
          <div className="d-flex gap-3">
            <span>Terms & Conditions</span>
            <span>Special</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
