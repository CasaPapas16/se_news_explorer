import "./Header.css";

function Header() {
  return (
    <header className="header">
      <p className="header__name">NewsExplorer</p>
      <p className="header__home">Home</p>
      <button className="header__login-btn">Sign In</button>
    </header>
  );
}

export default Header;
