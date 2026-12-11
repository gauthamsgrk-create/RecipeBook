
import { useState } from "react";

function RecipeImage({ src, alt }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <div className="recipe-image-wrapper">

      {loading && !error && (
        <div className="image-skeleton"></div>
      )}

      {error ? (
        <div className="image-fallback">
          <span>🍽️</span>
          <p>Image unavailable</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={loading ? "image-loading" : "image-loaded"}
          onLoad={() => setLoading(false)}
          onError={() => {
            setError(true);
            setLoading(false);
          }}
        />
      )}

    </div>
  );
}

export default RecipeImage;
