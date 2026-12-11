
import { NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function Navbar() {
  const { favorites } = useFavorites();

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <NavLink to="/" className="logo">
          <span className="logo-icon">🍳</span>
          <span>Recipe<span className="logo-highlight">Book</span></span>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>

          <NavLink to="/recipes" className="nav-link">
            Recipes
          </NavLink>

          <NavLink to="/favorites" className="nav-link favorites-link">
            <span>❤️</span>
            Favorites
            <span className="favorites-count">
              {favorites.length}
            </span>
          </NavLink>

          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
