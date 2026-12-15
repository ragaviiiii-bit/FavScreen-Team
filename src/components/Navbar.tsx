import { NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  function handleAccountAction() {
    if (user) {
      logout();
      navigate("/");
      return;
    }
    navigate("/login");
  }

  return (
    <header className="site-header">
      <NavLink to="/" className="brand" aria-label="FavScreen home">
        <span className="brand-mark">F</span>
        <span>Fav<span className="brand-accent">Screen</span></span>
      </NavLink>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/movies">Movies</NavLink>
        <NavLink to="/anime">Anime</NavLink>
        <NavLink to="/series">Series</NavLink>
        <NavLink to="/favourites">Favourites</NavLink>
      </nav>
      <button className="account-button" type="button" onClick={handleAccountAction}>
        {user ? "Logout" : "Login"}
      </button>
    </header>
  );
}
