import { useState } from "react";
import "./Navbar.css";
import { HiOutlineBars3 } from "react-icons/hi2";

import MobileMenu from "../MobileMenu/MobileMenu";
import HirePopup from "../HirePopup/HirePopup";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="container navbar-container">
          <h2 className="logo">
            Mazen<span>.</span>
          </h2>

          <nav className="desktop-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>

          <button className="hire-btn" onClick={() => setShowPopup(true)}>
            Hire Me
          </button>

          <button className="burger" onClick={() => setMenuOpen(true)}>
            <HiOutlineBars3 />
          </button>
        </div>
      </header>

      {menuOpen && <MobileMenu closeMenu={() => setMenuOpen(false)} />}

      {showPopup && <HirePopup closePopup={() => setShowPopup(false)} />}
    </>
  );
}
