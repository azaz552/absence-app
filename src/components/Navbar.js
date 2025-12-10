// src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark mb-4">
      <div className="container d-flex gap-4">
        <Link to="/" className="navbar-brand text-white">
          Gestion Absences
        </Link>
        <Link to="/" className="text-white nav-link">
          Stagiaires
        </Link>
        <Link to="/absences" className="text-white nav-link">
          Absences
        </Link>
      </div>
    </nav>
  );
}
