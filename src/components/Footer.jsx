
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>🍽️ RecipeBook</h2>
          <p>
            Discover delicious recipes, explore new flavours,
            and make every meal special.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/recipes">Recipes</Link>
          <Link to="/favorites">Favorites</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/recipes?category=Breakfast">Breakfast</Link>
          <Link to="/recipes?category=Indian">Indian</Link>
          <Link to="/recipes?category=Healthy">Healthy</Link>
          <Link to="/recipes?category=Dessert">Desserts</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 RecipeBook. All Rights Reserved.</p>
        <p>Made with ❤️ for food lovers</p>
      </div>
    </footer>
  );
}

export default Footer;
