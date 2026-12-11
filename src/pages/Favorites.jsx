
import { Link } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <main className="recipes-page favorites-page">
      <div className="page-header">
        <h1>My Favorites ❤️</h1>
        <p>Your personally saved recipes.</p>
      </div>

      {favorites.length > 0 ? (
        <div className="recipes-grid">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <h2>No Favorites Yet!</h2>
          <p>Start adding your favorite recipes.</p>
          <Link to="/recipes" className="view-recipe">
            Explore Recipes →
          </Link>
        </div>
      )}
    </main>
  );
}

export default Favorites;
