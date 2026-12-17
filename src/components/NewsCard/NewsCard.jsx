import { useState } from "react";
import bookmarkImage from "../../assets/bookmark.png";
import bookmarkHoverImage from "../../assets/bookmarkHover.png";
import bookmarkCheckedImage from "../../assets/bookmarkChecked.png";
import trashImage from "../../assets/trash.png";
import "./NewsCard.css";

function NewsCard({
  article,
  isLoggedIn,
  isSaved,
  onBookmarkClick,
  showKeyword = false,
  isSavedView = false,
}) {
  const [isBookmarkHovered, setIsBookmarkHovered] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const articleTitle = article.title || "Untitled article";
  const articleDescription =
    article.description || "No description available.";
  const sourceName = article.source?.name || "Unknown source";
  const publishedDate = new Date(article.publishedAt);
  const formattedDate = Number.isNaN(publishedDate.getTime())
    ? "Unknown date"
    : new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      }).format(publishedDate);
  const bookmarkImageSource = isSavedView
    ? trashImage
    : isSaved
      ? bookmarkCheckedImage
      : isBookmarkHovered
        ? bookmarkHoverImage
        : bookmarkImage;

  return (
    <article className="news-card">
      <div className="news-card__image-container">
        <div
          className="news-card__image"
          role="img"
          aria-label={articleTitle}
        >
          {article.urlToImage && !imageFailed && (
            <img
              src={article.urlToImage}
              alt=""
              aria-hidden="true"
              onError={() => setImageFailed(true)}
            />
          )}
        </div>
        {showKeyword && article.keyword && (
          <span className="news-card__keyword">{article.keyword}</span>
        )}
        <div
          className={`news-card__bookmark-wrap ${
            isLoggedIn ? "news-card__bookmark-wrap--logged-in" : ""
          }`}
        >
          <button
            className="news-card__bookmark"
            type="button"
            aria-label={
              !isLoggedIn
                ? "Sign in to save articles"
                : isSaved
                  ? `Remove ${articleTitle} from saved articles`
                  : `Save ${articleTitle}`
            }
            aria-pressed={isLoggedIn ? isSaved : undefined}
            aria-disabled={!isLoggedIn}
            onClick={() => onBookmarkClick(article)}
            onMouseEnter={() => setIsBookmarkHovered(true)}
            onMouseLeave={() => setIsBookmarkHovered(false)}
            onFocus={() => setIsBookmarkHovered(true)}
            onBlur={() => setIsBookmarkHovered(false)}
          >
            <img src={bookmarkImageSource} alt="" aria-hidden="true" />
          </button>
          {!isLoggedIn && (
            <span className="news-card__bookmark-tooltip" role="tooltip">
              Sign in to save articles.
            </span>
          )}
          {isSavedView && (
            <span className="news-card__bookmark-tooltip" role="tooltip">
              Remove from saved
            </span>
          )}
        </div>
      </div>
      <div className="news-card__content">
        <time
          className="news-card__date"
          dateTime={article.publishedAt || undefined}
        >
          {formattedDate}
        </time>
        <h3 className="news-card__title">{articleTitle}</h3>
        <p className="news-card__description">{articleDescription}</p>
        <p className="news-card__source">{sourceName}</p>
      </div>
    </article>
  );
}

export default NewsCard;
