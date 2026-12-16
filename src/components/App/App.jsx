import { useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import "./App.css";
import Header from "../Header/Header";
import Main from "../Main/Main";
import NewsCard from "../NewsCard/NewsCard";
import SearchResults from "../SearchResults/SearchResults";
import AuthModal from "../AuthModal/AuthModal";
import About from "../About/About";
import Footer from "../Footer/Footer";
import {
  checkAuthToken,
  signIn,
  signOut,
  signUp,
} from "../../utils/auth";
import {
  deleteSavedArticle,
  getSavedArticles,
  saveArticle,
} from "../../utils/savedArticles";
import { searchNews } from "../../utils/newsApi";

const requestErrorMessage =
  "Sorry, something went wrong during the request. Please try again later.";

function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [articles, setArticles] = useState([]);
  const [savedArticles, setSavedArticles] = useState([]);
  const [bookmarkError, setBookmarkError] = useState("");
  const [searchStatus, setSearchStatus] = useState("idle");
  const [searchId, setSearchId] = useState(0);
  const requestControllerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const currentView = location.pathname === "/saved-news" ? "saved" : "search";

  useEffect(() => {
    let isMounted = true;

    checkAuthToken()
      .then((user) => {
        if (isMounted) {
          setCurrentUser(user);
        }
      })
      .catch((error) => {
        console.error("Could not check the saved sign-in session:", error);
      });

    getSavedArticles()
      .then((saved) => {
        if (isMounted) {
          setSavedArticles(saved);
        }
      })
      .catch((error) => {
        console.error("Could not load saved articles:", error);
        setBookmarkError("Could not load saved articles. Please try again.");
      });

    return () => {
      isMounted = false;
      requestControllerRef.current?.abort();
    };
  }, []);

  async function handleSearch(term) {
    requestControllerRef.current?.abort();
    const controller = new AbortController();
    requestControllerRef.current = controller;

    setSearchTerm(term);
    setArticles([]);
    setSearchStatus("loading");
    setSearchId((id) => id + 1);

    try {
      const results = await searchNews(term, controller.signal);
      if (controller.signal.aborted) {
        return;
      }

      setArticles(results);
      setSearchStatus(results.length > 0 ? "success" : "empty");
    } catch (error) {
      if (error.name === "AbortError") {
        return;
      }

      console.error("News search failed:", error);
      setArticles([]);
      setSearchStatus("error");
    }
  }

  async function handleAuthenticate(credentials) {
    if (credentials.mode === "sign-up") {
      await signUp(credentials);
      return { registered: true };
    }

    const user = await signIn(credentials);
    setCurrentUser(user);
    setIsAuthModalOpen(false);
    return { registered: false };
  }

  function handleSignOut() {
    signOut();
    setCurrentUser(null);
    navigate("/");
  }

  async function handleBookmarkClick(article) {
    if (!currentUser) {
      setIsAuthModalOpen(true);
      return;
    }

    setBookmarkError("");
    try {
      const isSaved = savedArticles.some(
        (savedArticle) => savedArticle.url === article.url,
      );
      const updatedSavedArticles = isSaved
        ? await deleteSavedArticle(article.url)
        : await saveArticle(article, searchTerm);
      setSavedArticles(updatedSavedArticles);
    } catch (error) {
      console.error("Could not update saved articles:", error);
      setBookmarkError("Could not update saved articles. Please try again.");
    }
  }

  const keywordCounts = savedArticles.reduce((counts, article) => {
    const keyword = article.keyword?.trim();
    if (keyword) {
      counts[keyword] = (counts[keyword] || 0) + 1;
    }
    return counts;
  }, {});

  const keywords = Object.entries(keywordCounts)
    .sort(([, aCount], [, bCount]) => bCount - aCount)
    .map(([keyword]) => keyword);

  function formatKeywords() {
    if (keywords.length === 0) return "none";
    if (keywords.length === 1) return keywords[0];
    if (keywords.length === 2) return `${keywords[0]} and ${keywords[1]}`;
    if (keywords.length === 3) {
      return `${keywords[0]}, ${keywords[1]}, and ${keywords[2]}`;
    }
    return `${keywords[0]}, ${keywords[1]}, and ${keywords.length - 2} other`;
  }

  const savedArticleCountLabel =
    savedArticles.length === 1 ? "article" : "articles";

  return (
    <div className="page">
      <section
        className={`page__hero ${
          currentView === "saved" ? "page__hero--saved" : ""
        }`}
      >
        <div className="page__content">
          <Header
            currentUser={currentUser}
            savedArticlesCount={savedArticles.length}
            currentView={currentView}
            onSignInClick={() => setIsAuthModalOpen(true)}
            onSignOut={handleSignOut}
          />
          {currentView === "search" ? (
            <Main onSearch={handleSearch} />
          ) : (
            <div className="saved-summary">
              <p className="saved-summary__label">Saved articles</p>
              <h1 className="saved-summary__title">
                {currentUser?.name}, you have {savedArticles.length} saved{" "}
                {savedArticleCountLabel}
              </h1>
              <p className="saved-summary__keywords">
                By keywords: <strong>{formatKeywords()}</strong>
              </p>
            </div>
          )}
        </div>
      </section>
      <Routes>
        <Route
          path="/"
          element={
            <>
              {searchStatus !== "idle" && (
                <SearchResults
                  key={searchId}
                  searchTerm={searchTerm}
                  articles={articles}
                  status={searchStatus}
                  errorMessage={requestErrorMessage}
                  currentUser={currentUser}
                  savedArticles={savedArticles}
                  bookmarkError={bookmarkError}
                  onBookmarkClick={handleBookmarkClick}
                />
              )}
              <div className="page__about">
                <About />
              </div>
            </>
          }
        />
        <Route
          path="/saved-news"
          element={
            currentUser ? (
              <main className="saved-results">
                {bookmarkError && (
                  <p className="saved-results__error" role="alert">
                    {bookmarkError}
                  </p>
                )}
                {savedArticles.length > 0 ? (
                  <div className="saved-results__grid">
                    {savedArticles.map((article) => (
                      <NewsCard
                        key={article.url}
                        article={article}
                        isLoggedIn={true}
                        isSaved={true}
                        showKeyword={true}
                        isSavedView={true}
                        onBookmarkClick={handleBookmarkClick}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="saved-results__empty">
                    You have no saved articles.
                  </p>
                )}
              </main>
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      {isAuthModalOpen && (
        <AuthModal
          onClose={() => setIsAuthModalOpen(false)}
          onAuthenticate={handleAuthenticate}
        />
      )}
    </div>
  );
}

export default App;
