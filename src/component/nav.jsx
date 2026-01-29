import React from 'react';
import { Link } from 'react-router-dom';
const Nav = () => {
    return (
        <div>
           <nav className="navbar navbar-expand-lg bg-white shadow-sm">
      <div className="container">
        {/* Brand */}
        <Link
          className="navbar-brand fw-bold fs-3"
          to="/"
          style={{ color: "#ff7a00" }}
        >
          TasteFusion
        </Link>

        {/* Toggle button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#tasteNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav items */}
        <div className="collapse navbar-collapse" id="tasteNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-3">
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/menu">
                Menu
              </Link>
            </li>

           

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/about">
                About
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav> 
        </div>
    );
}

export default Nav;
