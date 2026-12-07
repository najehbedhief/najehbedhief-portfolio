import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          NB<span>.</span>
        </a>

        <nav className={`navbar-links ${isOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          {/* <a href="#experience" onClick={closeMenu}>Experience</a> */}
          <a href="#projects" onClick={closeMenu}>Projects</a>
          {/* <a href="#education" onClick={closeMenu}>Education</a> */}
          <a href="#certifications" onClick={closeMenu}>Certifications</a>

          <a
            href="#contact"
            className="navbar-contact"
            onClick={closeMenu}
          >
            Contact
          </a>
        </nav>

        <button
          className={`navbar-toggle ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;