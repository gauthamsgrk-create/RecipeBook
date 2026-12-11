
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import recipes from "../data/recipes";

function Recipes() {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setSelectedCategory(searchParams.get("category") || "All");
  }, [searchParams]);

  const categories = [
    "All",
    "Breakfast",
    "Indian",
    "Italian",
    "Pasta",
    "Pizza",
    "Healthy",
    "Dessert",
  ];

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch =
      recipe.name.toLowerCase().includes(search.toLowerCase()) ||
      recipe.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      recipe.category.toLowerCase() === selectedCategory.toLowerCase() ||
      recipe.name.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="recipes-page">

      <section className="recipes-header">
        <span className="section-label">OUR COLLECTION</span>

        <h1>Explore Our Recipes 🍳</h1>

        <p>
          Discover delicious recipes and find something perfect
          for your next meal.
        </p>

        <div className="recipes-search">
          <span>🔍</span>

          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <section className="recipe-filter-section">

        <div className="filter-heading">
          <h2>Browse Recipes</h2>
          <span>{filteredRecipes.length} recipes found</span>
        </div>

        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

      </section>

      <section className="all-recipes">

        {filteredRecipes.length > 0 ? (
          <div className="recipe-grid">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
              />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <span>😕</span>
            <h3>No recipes found</h3>
            <p>Try another recipe name or category.</p>

            <button
              className="reset-btn"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        )}

      </section>

    </main>
  );
}

export default Recipes;
