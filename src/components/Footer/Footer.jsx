import { Link } from "react-router-dom";
import githubImage from "../../assets/github.png";
import linkedInImage from "../../assets/LinkedIn.png";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__copyright">© 2026 Adrian Sandoval, NewsExplorer</p>
      <nav className="footer__nav" aria-label="Footer navigation">
        <Link className="footer__home" to="/">
          Home
        </Link>
        <a
          className="footer__link"
          href="https://tripleten.com"
          target="_blank"
          rel="noreferrer"
        >
          TripleTen
        </a>
        <a
          className="footer__social"
          href="https://github.com/CasaPapas16"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <img src={githubImage} alt="github" />
        </a>
        <a
          className="footer__social"
          href="https://www.linkedin.com/in/adrian-sandoval-casa/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <img src={linkedInImage} alt="linkedIn" />
        </a>
      </nav>
    </footer>
  );
}

export default Footer;
