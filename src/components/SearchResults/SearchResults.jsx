import { useState } from "react";
import NewsCard from "../NewsCard/NewsCard";
import Preloader from "../Preloader/Preloader";
import "./SearchResults.css";

function SearchResults({
  searchTerm,
  articles,
  status,
  errorMessage,
  currentUser,
  savedArticles,
  bookmarkError,
  onBookmarkClick,
}) {
  const [visibleCount, setVisibleCount] = useState(3);

  return (
    <section
      className="search-results"
      aria-labelledby="search-results-title"
      aria-busy={status === "loading"}
    >
      <div className="search-results__container">
        <h2 className="search-results__title" id="search-results-title">
          Search results for “{searchTerm}”
        </h2>
        {bookmarkError && (
          <p className="search-results__bookmark-error" role="alert">
            {bookmarkError}
          </p>
        )}
        {status === "loading" && <Preloader />}
        {status === "error" && (
          <p className="search-results__message" role="alert">
            {errorMessage}
          </p>
        )}
        {status === "empty" && (
          <p className="search-results__message">Nothing Found</p>
        )}
        {status === "success" && (
          <>
            <div className="search-results__grid">
              {articles.slice(0, visibleCount).map((article) => (
                <NewsCard
                  key={article.url}
                  article={article}
                  isLoggedIn={Boolean(currentUser)}
                  isSaved={savedArticles.some(
                    (savedArticle) => savedArticle.url === article.url,
                  )}
                  onBookmarkClick={onBookmarkClick}
                />
              ))}
            </div>
            {visibleCount < articles.length && (
              <button
                className="search-results__show-more"
                type="button"
                onClick={() => setVisibleCount((count) => count + 3)}
              >
                Show more
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default SearchResults;
