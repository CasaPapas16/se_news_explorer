import { useState } from "react";
import NewsCard from "../NewsCard/NewsCard";
import "./SearchResults.css";

const demoArticles = [
  {
    date: "November 4, 2024",
    dateTime: "2024-11-04",
    title: "A quieter way to explore the forest",
    description:
      "Researchers are finding that slower, lower-impact visits can help people connect with nature while giving local wildlife more room to thrive.",
    source: "Nature Journal",
    keywords: "nature forest wildlife outdoors",
    artwork: "news-card__image--forest",
    imageDescription: "Illustration of a green forest",
  },
  {
    date: "February 19, 2024",
    dateTime: "2024-02-19",
    title: "Why mountain lakes are changing",
    description:
      "A new field study follows the seasonal rhythms of alpine lakes and explains how warmer winters affect the plants and animals around them.",
    source: "Field Notes",
    keywords: "nature mountain lake water climate",
    artwork: "news-card__image--lake",
    imageDescription: "Illustration of a mountain lake",
  },
  {
    date: "October 19, 2023",
    dateTime: "2023-10-19",
    title: "Wildlife corridors reconnect habitats",
    description:
      "Conservation groups are restoring natural paths between protected areas, helping native species move safely through a changing landscape.",
    source: "Wild Places",
    keywords: "nature wildlife animals conservation",
    artwork: "news-card__image--wildlife",
    imageDescription: "Illustration of wildlife in a landscape",
  },
  {
    date: "August 8, 2023",
    dateTime: "2023-08-08",
    title: "Coastal gardens welcome native plants",
    description:
      "Communities along the coast are replacing thirsty lawns with native plants that support pollinators and stand up to salty winds.",
    source: "The Green Report",
    keywords: "nature coast coastal plants garden",
    artwork: "news-card__image--coast",
    imageDescription: "Illustration of a coastal landscape",
  },
  {
    date: "June 12, 2023",
    dateTime: "2023-06-12",
    title: "A closer look at life above the tree line",
    description:
      "Small alpine plants have adapted to short summers and strong winds. Scientists are documenting how these fragile communities respond to change.",
    source: "Field Notes",
    keywords: "nature mountain plants alpine",
    artwork: "news-card__image--mountain",
    imageDescription: "Illustration of a mountain landscape",
  },
  {
    date: "April 3, 2023",
    dateTime: "2023-04-03",
    title: "Restoring meadows one season at a time",
    description:
      "Local volunteers are bringing native grasses and wildflowers back to open spaces, creating healthy habitat for insects and birds.",
    source: "Nature Journal",
    keywords: "nature meadow plants flowers birds",
    artwork: "news-card__image--meadow",
    imageDescription: "Illustration of a meadow",
  },
  {
    date: "January 17, 2023",
    dateTime: "2023-01-17",
    title: "What birds can tell us about healthy forests",
    description:
      "Long-term bird counts are helping ecologists understand which forest restoration efforts create the strongest and most diverse habitats.",
    source: "Wild Places",
    keywords: "nature birds forest wildlife",
    artwork: "news-card__image--forest",
    imageDescription: "Illustration of a green forest",
  },
  {
    date: "September 26, 2022",
    dateTime: "2022-09-26",
    title: "Keeping freshwater streams cool",
    description:
      "Restoring shade along stream banks can protect freshwater ecosystems and give native fish a better chance during warmer months.",
    source: "The Green Report",
    keywords: "nature stream water fish conservation",
    artwork: "news-card__image--lake",
    imageDescription: "Illustration of a freshwater landscape",
  },
  {
    date: "May 10, 2022",
    dateTime: "2022-05-10",
    title: "Small parks make room for urban nature",
    description:
      "Pocket parks and native plantings are turning overlooked city corners into useful habitat for pollinators, birds, and nearby residents.",
    source: "Nature Journal",
    keywords: "nature plants city parks birds",
    artwork: "news-card__image--meadow",
    imageDescription: "Illustration of a green meadow",
  },
];

function SearchResults({ searchTerm }) {
  const [visibleCount, setVisibleCount] = useState(3);
  const normalizedSearchTerm = searchTerm.toLowerCase();
  const matchingArticles = demoArticles.filter((article) =>
    `${article.title} ${article.description} ${article.source} ${article.keywords}`
      .toLowerCase()
      .includes(normalizedSearchTerm),
  );
  const visibleArticles = matchingArticles.slice(0, visibleCount);

  return (
    <section className="search-results" aria-labelledby="search-results-title">
      <div className="search-results__container">
        <h2 className="search-results__title" id="search-results-title">
          Search results
        </h2>
        {matchingArticles.length > 0 ? (
          <>
            <div className="search-results__grid">
              {visibleArticles.map((article) => (
                <NewsCard key={article.title} article={article} />
              ))}
            </div>
            {visibleCount < matchingArticles.length && (
              <button
                className="search-results__show-more"
                type="button"
                onClick={() => setVisibleCount((count) => count + 3)}
              >
                Show more
              </button>
            )}
          </>
        ) : (
          <p className="search-results__empty">
            No demo articles found for “{searchTerm}”. Try “nature,” “forest,”
            or “wildlife.”
          </p>
        )}
      </div>
    </section>
  );
}

export default SearchResults;
