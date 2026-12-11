import { useEffect, useRef, useState } from "react";
import "./App.css";
import Header from "../Header/Header";
import Main from "../Main/Main";
import SearchResults from "../SearchResults/SearchResults";
import AuthModal from "../AuthModal/AuthModal";
import { checkAuthToken, signInMock, signOutMock } from "../../utils/auth";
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
    const user = await signInMock(credentials);
    setCurrentUser(user);
    setIsAuthModalOpen(false);
  }

  function handleSignOut() {
    signOutMock();
    setCurrentUser(null);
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
        : await saveArticle(article);
      setSavedArticles(updatedSavedArticles);
    } catch (error) {
      console.error("Could not update saved articles:", error);
      setBookmarkError("Could not update saved articles. Please try again.");
    }
  }

  return (
    <div className="page">
      <section className="page__hero">
        <div className="page__content">
          <Header
            currentUser={currentUser}
            onSignInClick={() => setIsAuthModalOpen(true)}
            onSignOut={handleSignOut}
          />
          <Main onSearch={handleSearch} />
        </div>
      </section>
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
