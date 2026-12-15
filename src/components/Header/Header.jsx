import { Link, NavLink } from "react-router-dom";
import "./Header.css";

function Header({
  currentUser,
  savedArticlesCount,
  currentView,
  onSignInClick,
  onSignOut,
}) {
  const isSavedView = currentView === "saved";

  return (
    <header className={`header ${isSavedView ? "header--saved" : ""}`}>
      <Link className="header__name" to="/">
        NewsExplorer
      </Link>
      <NavLink
        className="header__nav-button"
        to="/"
        end
      >
        Home
      </NavLink>
      {currentUser ? (
        <>
          <NavLink
            className="header__nav-button"
            to="/saved-news"
          >
            Saved articles{savedArticlesCount > 0 ? ` (${savedArticlesCount})` : ""}
          </NavLink>
          <button
            className="header__login-btn"
            type="button"
            onClick={onSignOut}
            aria-label={`Sign out ${currentUser.name}`}
          >
            <span className="header__user">{currentUser.name}</span>
            <span className="header__logout-icon" aria-hidden="true">
              &#x2192;
            </span>
          </button>
        </>
      ) : (
        <>
          <NavLink
            className="header__nav-button"
            to="/saved-news"
            onClick={(event) => {
              event.preventDefault();
              onSignInClick();
            }}
          >
            Saved articles
          </NavLink>
          <button
            className="header__login-btn"
            type="button"
            onClick={onSignInClick}
          >
            Sign in
          </button>
        </>
      )}
    </header>
  );
}

export default Header;
