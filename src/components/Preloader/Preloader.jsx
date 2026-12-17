import "./Preloader.css";

function Preloader() {
  return (
    <div className="preloader" role="status" aria-label="Loading news">
      <span className="preloader__spinner" aria-hidden="true" />
      <p className="preloader__text">Searching for news...</p>
    </div>
  );
}

export default Preloader;
