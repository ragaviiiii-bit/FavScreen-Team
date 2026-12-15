import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../lib/auth";

const links = [
  { to: "/", label: "Home" },
  { to: "/movies", label: "Movies" },
  { to: "/anime", label: "Anime" },
  { to: "/web-series", label: "Web Series" },
];

export default function Navbar() {
  const { session } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <NavLink to="/" className="brand" onClick={() => setMenuOpen(false)}>Lumiere</NavLink>
      <button
        type="button"
        className="nav-menu"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <div className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} onClick={() => setMenuOpen(false)}>
            {link.label}
          </NavLink>
        ))}
      </div>
      <label className="nav-search" aria-label="Global search">
        <span aria-hidden="true">⌕</span>
        <input type="search" placeholder="Search movies & series" />
      </label>
      <NavLink to={session ? "/user" : "/login"} className="user-btn">
        {session ? "User info" : "Log in"}
      </NavLink>
    </nav>
  );
}
