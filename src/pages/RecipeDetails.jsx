
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import recipes from "../data/recipes";
import RecipeImage from "../components/RecipeImage";

function RecipeDetails() {
  const { id } = useParams();
  const { toggleFavorite, isFavorite } = useFavorites();

  const [checkedIngredients, setCheckedIngredients] = useState([]);

  const recipe = recipes.find(
    (item) => item.id === Number(id)
  );

  useEffect(() => {
    setCheckedIngredients([]);
  }, [id]);

  const toggleIngredient = (index) => {
    setCheckedIngredients((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  if (!recipe) {
    return (
      <div className="no-results">
        <h2>Recipe Not Found</h2>
        <Link to="/recipes">Back to Recipes</Link>
      </div>
    );
  }

  return (
    <main className="details-page">

      <Link to="/recipes" className="back-link">
        ← Back to Recipes
      </Link>

      <section className="details-hero">

        <div className="details-image">
        <RecipeImage
        key={recipe.image}
        src={recipe.image}
        alt={recipe.name} />
        </div>

        <div className="details-content">

          <span className="recipe-category">
            {recipe.category}
          </span>

          <h1>{recipe.name}</h1>

          <p>
            Discover this delicious recipe and prepare
            something special at home.
          </p>

          <div className="details-meta">
            <div>
              <span>⏱</span>
              <strong>{recipe.time}</strong>
              <small>Cooking Time</small>
            </div>

            <div>
              <span>⭐</span>
              <strong>{recipe.rating}</strong>
              <small>Rating</small>
            </div>

            <div>
              <span>👥</span>
              <strong>{recipe.servings}</strong>
              <small>Servings</small>
            </div>
          </div>

          {/* FAVORITE BUTTON */}

          <button
            className={`details-favorite-btn ${
              isFavorite(recipe.id) ? "saved" : ""
            }`}
            onClick={() => toggleFavorite(recipe)}
          >
            {isFavorite(recipe.id)
              ? "♥ Remove from Favorites"
              : "♡ Add to Favorites"}
          </button>

        </div>

      </section>

      <section className="details-body">

        {/* INGREDIENTS */}

        <div className="ingredients-section">

          <h2>🥕 Ingredients</h2>

          <div className="ingredients-progress">
            <span>
              {checkedIngredients.length} of{" "}
              {recipe.ingredients.length} ready
            </span>

            <button
              className="clear-ingredients"
              onClick={() => setCheckedIngredients([])}
            >
              Reset
            </button>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${
                  (checkedIngredients.length /
                    recipe.ingredients.length) * 100
                }%`,
              }}
            />
          </div>

          <div className="ingredient-checklist">
            {recipe.ingredients.map((ingredient, index) => (
              <label
                key={index}
                className={`ingredient-item ${
                  checkedIngredients.includes(index)
                    ? "checked"
                    : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={checkedIngredients.includes(index)}
                  onChange={() => toggleIngredient(index)}
                />

                <span>{ingredient}</span>
              </label>
            ))}
          </div>

          {checkedIngredients.length ===
            recipe.ingredients.length && (
            <div className="ingredients-complete">
              🎉 All ingredients ready! Let's cook.
            </div>
          )}

        </div>

        {/* COOKING INSTRUCTIONS */}

        <div className="instructions-section">

          <h2>👨‍🍳 Cooking Instructions</h2>

          <div className="instruction-list">
            {recipe.instructions.map((step, index) => (
              <div className="instruction-item" key={index}>

                <span className="step-number">
                  {index + 1}
                </span>

                <p>{step}</p>

              </div>
            ))}
          </div>

        </div>

      </section>

    </main>
  );
}

export default RecipeDetails;
