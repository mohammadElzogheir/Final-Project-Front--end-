import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const navLink = ({ isActive }) =>
    `nav-link px-3 ${isActive ? "text-success fw-semibold" : ""}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top" aria-label="Main Navigation">
      <div className="container position-relative">

        <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold" to="/">
          <span
            className="brand-logo rounded-circle bg-success-subtle text-success"
            style={{ width: 32, height: 32, display: "grid", placeItems: "center" }}
          >
            <i className="bi bi-mortarboard-fill" />
          </span>
          Edusion
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div id="mainNav" className="collapse navbar-collapse">

          <ul className="navbar-nav nav-center gap-lg-1 order-1 order-lg-1">
            <li className="nav-item">
              <NavLink to="/" end className={navLink}>Home</NavLink>
            </li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle px-3" href="#" data-bs-toggle="dropdown">Pages</a>
              <ul className="dropdown-menu">
                <li><NavLink className="dropdown-item" to="/about">About</NavLink></li>
                <li><NavLink className="dropdown-item" to="/contact">Contact</NavLink></li>
              </ul>
            </li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle px-3" href="#" data-bs-toggle="dropdown">Courses</a>
              <ul className="dropdown-menu">
                <li><NavLink className="dropdown-item" to="/courses">All Courses</NavLink></li>
              </ul>
            </li>

            <li className="nav-item">
              <NavLink to="/blog" className={navLink}>Blog</NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className={navLink}>Contact</NavLink>
            </li>
          </ul>

          <ul className="navbar-nav nav-actions ms-auto gap-2 order-2 order-lg-2">
            <li className="nav-item">
              <a href="#" className="nav-link px-3">Account</a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link px-3">Login</a>
            </li>
          </ul>

        </div>
      </div>
    </nav>
  );
}
