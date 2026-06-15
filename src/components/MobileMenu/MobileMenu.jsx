import "./MobileMenu.css";
import navLinks from "../../data/navLink";

export default function MobileMenu({ closeMenu }) {
  return (
    <div className="mobile-overlay">
      <div className="mobile-menu">
        <button className="close-btn" onClick={closeMenu}>
          ✕
        </button>

        {navLinks.map((link) => (
          <a key={link.id} href={link.path} onClick={closeMenu}>
            {link.title}
          </a>
        ))}
      </div>
    </div>
  );
}
