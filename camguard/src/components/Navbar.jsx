import React, { useState } from "react";
import "/src/styles/navbar.css";
import { FaBars, FaTimes, FaShieldAlt } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo">
          <FaShieldAlt className="logo-icon" />
          <span>CamGuard</span>
        </div>

        {/* Hamburger Icon (Visible only on mobile) */}
        <div className="mobile-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Nav Links */}
        <ul className={isOpen ? "nav-links active" : "nav-links"}>
          <li><a href="#home" onClick={toggleMenu}>Home</a></li>
          <li><a href="#services" onClick={toggleMenu}>Services</a></li>
          <li><a href="#about" onClick={toggleMenu}>About</a></li>
          <li><a href="#contact" onClick={toggleMenu}>Contact</a></li>
          <li className="nav-cta-mobile">
            <button className="nav-btn">Free Quote</button>
          </li>
        </ul>

        {/* Desktop CTA (Hidden on mobile) */}
        <div className="nav-cta">
          <button className="nav-btn">Free Quote</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;