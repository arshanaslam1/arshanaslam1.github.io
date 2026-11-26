import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Nav.css";

const navLinks = [
  { label: "About",      path: "/" },
  { label: "Education",  path: "/education" },
  { label: "Experience", path: "/experience" },
  { label: "How I work",   path: "/services" },
  { label: "Contact",    path: "/#contact", isHash: true },
];

export default function Nav() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    if (path.startsWith("/#")) return false;
    return location.pathname.startsWith(path);
  };

  const handleHashLink = (e, path) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      window.location.href = path;
      return;
    }
    const id = path.replace("/#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`nav${scrolled ? " nav--scrolled" : ""}`}>
      <div className="nav-inner">
        <Link to="/" className="nav-logo">arshanaslam.me</Link>

        <div className="nav-links">
          {navLinks.map((link) =>
            link.isHash ? (
              <a
                key={link.label}
                href={link.path}
                className="nav-link"
                onClick={(e) => handleHashLink(e, link.path)}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.path}
                className={`nav-link${isActive(link.path) ? " nav-link--active" : ""}`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        <a href="mailto:hello@arshanaslam.me" className="nav-hire">
          hire me →
        </a>
      </div>
    </nav>
  );
}
