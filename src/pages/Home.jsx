import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import recipes from "../data/recipes";

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const categories = [
    { name: "Breakfast", icon: "🍳" },
    { name: "Indian", icon: "🍛" },
    { name: "Pasta", icon: "🍝" },
    { name: "Pizza", icon: "🍕" },
    { name: "Dessert", icon: "🍰" },
    { name: "Healthy", icon: "🥗" },
  ];

  const filteredRecipes = recipes.filter((recipe) =>
  recipe.name.toLowerCase().includes(search.toLowerCase()) ||
  recipe.category.toLowerCase().includes(search.toLowerCase())
);
  const popularRecipes = [...filteredRecipes]
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 3);

  return (
    <main className="home">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">🍴 Your Daily Recipe Companion</span>

          <h1>
            Discover Delicious
            <span> Recipes</span>
          </h1>

          <p>
            Explore simple, tasty and delicious recipes made for
            every kind of food lover.
          </p>

          {/* SEARCH */}
          <div className="home-search">
            <span>🔍</span>

            <input
              type="text"
              placeholder="Search your favorite recipe..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={() => navigate(`/recipes?search=${encodeURIComponent(search)}`)}>Search</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80"
            alt="Healthy food"
          />

        <div className="hero-badge">
          <span>🍽️</span>
          <div>
          <strong>{recipes.length} Delicious Recipes</strong>
          <small>Explore & Start Cooking</small>
        </div>
        </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE</span>
            <h2>Browse Categories</h2>
          </div>

          <Link to="/recipes">View all →</Link>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            
          <Link to={`/recipes?category=${encodeURIComponent(category.name)}`}
          className="category-card"key={category.name}>
          <div className="category-icon">{category.icon}</div>
          <h3>{category.name}</h3>
          <span>Explore recipes →</span>
          </Link>
          ))}
        </div>
      </section>

      {/* POPULAR RECIPES */}
      <section className="recipes-section">
        <div className="section-heading">
          <div>
            <span className="section-label">POPULAR</span>
            <h2>Popular Recipes</h2>
          </div>

          <Link to="/recipes">View all →</Link>
        </div>

    {popularRecipes.length > 0 ? (
  <div className="recipe-grid">
    {popularRecipes.map((recipe) => (
      <RecipeCard key={recipe.id} recipe={recipe} />
    ))}
  </div>
) : (
  <div className="no-results">
    <span>😕</span>
    <h3>No recipes found</h3>
    <p>Try searching for another recipe.</p>
  </div>
)}
      </section>

      {/* FEATURED */}
      
{/* FEATURED */}
<section className="featured-section">
  <div className="featured-image">
    <img
      src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=80"
      alt="Healthy delicious food"
    />
  </div>

  <div className="featured-content">
    <span className="section-label">✨ TODAY'S INSPIRATION</span>

    <h2>Make Every Meal a Delicious Memory</h2>

    <p>
      From quick breakfast ideas to delicious dinners,
      discover new flavours and bring happiness to your kitchen.
    </p>

    <div className="featured-points">
      <span>✓ Easy to Follow</span>
      <span>✓ Delicious Recipes</span>
      <span>✓ Made for Everyone</span>
    </div>

    <Link to="/recipes" className="primary-btn">
      Start Cooking →
    </Link>
  </div>
</section>


    </main>
  );
}

export default Home;