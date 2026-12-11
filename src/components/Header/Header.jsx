import "./Header.css";

function Header({ currentUser, onSignInClick, onSignOut }) {
  return (
    <header className="header">
      <p className="header__name">NewsExplorer</p>
      <p className="header__home">Home</p>
      {currentUser ? (
        <>
          <span className="header__user">{currentUser.name}</span>
          <button
            className="header__login-btn"
            type="button"
            onClick={onSignOut}
          >
            Sign out
          </button>
        </>
      ) : (
        <button
          className="header__login-btn"
          type="button"
          onClick={onSignInClick}
        >
          Sign in
        </button>
      )}
    </header>
  );
}

export default Header;
