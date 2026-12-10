import "./NewsCard.css";

function NewsCard({ article }) {
  return (
    <article className="news-card">
      <div
        className={`news-card__image ${article.artwork}`}
        role="img"
        aria-label={article.imageDescription}
      />
      <div className="news-card__content">
        <time className="news-card__date" dateTime={article.dateTime}>
          {article.date}
        </time>
        <h3 className="news-card__title">{article.title}</h3>
        <p className="news-card__description">{article.description}</p>
        <p className="news-card__source">{article.source}</p>
      </div>
    </article>
  );
}

export default NewsCard;
