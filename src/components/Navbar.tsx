import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const navigation = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Recognition", href: "/#recognition" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="/#home" className="navbar-logo" onClick={closeMenu}>
        SC<span>.</span>
        </a>
        

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}

          <a
            href="mailto:stefanocolla@hotmail.com"
            className="navbar-contact"
            onClick={closeMenu}
          >
            Let's talk <span>↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}