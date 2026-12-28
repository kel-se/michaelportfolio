import { FaDownload } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import { useState, useEffect } from "react";
import "../styles/Navbar.css";

export default function Navbar() {
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      const isScrollingDown = currentScrollPos > prevScrollPos;

      setIsNavVisible(!isScrollingDown || currentScrollPos < 50);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  return (
    <nav className={isNavVisible ? "" : "nav-hidden"}>
      <div className="nav-container">
        <a className="logo" href="#home" aria-label="Michael's portfolio home">
          <span>SWE</span> Michael
        </a>

        <button
          type="button"
          className="nav-menu-button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        <ul className={isMenuOpen ? "nav-links nav-links-open" : "nav-links"}>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#github-contributions">Contribution Activity</a></li>
          <li><a href="#achievements">Achievements</a></li>
          <li><a href="#contact">Contact</a></li>

          <li>
            <a
              href="/resume.pdf"
              download="Michael_Resume.pdf"
              className="btn nav-cta"
            >
              <span>Resume</span>
              <FaDownload size={14} style={{ display: "inline-block" }} />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
