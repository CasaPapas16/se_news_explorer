import "./Header.css";

function Header({ onSignInClick }) {
  return (
    <header className="header">
      <p className="header__name">NewsExplorer</p>
      <p className="header__home">Home</p>
      <button
        className="header__login-btn"
        type="button"
        onClick={onSignInClick}
      >
        Sign in
      </button>
    </header>
  );
}

export default Header;
