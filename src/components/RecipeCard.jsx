
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import RecipeImage from "./RecipeImage";

function RecipeCard({ recipe }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="recipe-card">
      <div className="recipe-image">
        <RecipeImage
  key={recipe.image}
  src={recipe.image}
  alt={recipe.name}
/>

        <button
          className="favorite-btn"
          onClick={() => toggleFavorite(recipe)}
        >
          {isFavorite(recipe.id) ? "❤️" : "♡"}
        </button>
      </div>

      <div className="recipe-info">
        <span className="recipe-category">{recipe.category}</span>
        <h3>{recipe.name}</h3>

        <div className="recipe-meta">
          <span>⏱ {recipe.time}</span>
          <span>⭐ {recipe.rating}</span>
        </div>

        <Link to={`/recipe/${recipe.id}`} className="view-recipe">
          View Recipe →
        </Link>
      </div>
    </div>
  );
}

export default RecipeCard;
