import { useState } from "react";
import "./SearchForm.css";

function SearchForm({ onSearch }) {
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const searchTerm = String(formData.get("search") ?? "").trim();

    if (!searchTerm) {
      setErrorMessage("Please enter a keyword");
      return;
    }

    setErrorMessage("");
    onSearch(searchTerm);
  }

  return (
    <div>
      <form className="search-form" onSubmit={handleSubmit} noValidate>
        <input
          className="search-form__input"
          type="search"
          name="search"
          placeholder="Enter topic"
          aria-label="Search news topics"
          aria-describedby={errorMessage ? "search-form-error" : undefined}
          aria-invalid={Boolean(errorMessage)}
          onChange={() => setErrorMessage("")}
        />
        <button className="search-form__button" type="submit">
          Search
        </button>
      </form>
      {errorMessage && (
        <p className="search-form__error" id="search-form-error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}

export default SearchForm;
