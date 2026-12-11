
import { Link } from "react-router-dom";

function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <span className="about-label">ABOUT RECIPEBOOK</span>
        <h1>Cooking Made Simple & Delicious!</h1>
        <p>
          Discover amazing recipes, explore new flavours, and make
          every meal special with RecipeBook.
        </p>
        <Link to="/recipes" className="view-recipe">
          Explore Recipes →
        </Link>
      </section>

      <section className="about-content">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80"
            alt="Cooking in a kitchen"
          />
        </div>

        <div className="about-text">
          <span className="about-label">OUR STORY</span>
          <h2>Bringing People Together Through Food</h2>
          <p>
            RecipeBook is a simple recipe platform created for
            everyone who loves cooking. Whether you are a beginner
            or an experienced cook, you can discover recipes that
            make cooking enjoyable.
          </p>
          <p>
            From quick breakfasts to delicious dinners and desserts,
            find inspiration for your next meal.
          </p>
        </div>
      </section>

      <section className="about-features">
        <h2>Why Choose RecipeBook?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <span>🍲</span>
            <h3>Easy Recipes</h3>
            <p>Simple recipes with easy-to-follow instructions.</p>
          </div>

          <div className="feature-card">
            <span>❤️</span>
            <h3>Save Favorites</h3>
            <p>Save your favourite recipes and access them anytime.</p>
          </div>

          <div className="feature-card">
            <span>🔍</span>
            <h3>Easy Discovery</h3>
            <p>Search and explore recipes by category.</p>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready to Discover Your Next Favourite Recipe?</h2>
        <p>Explore delicious recipes and start cooking today!</p>
        <Link to="/recipes" className="view-recipe">
          Browse Recipes →
        </Link>
      </section>

    </main>
  );
}

export default About;
