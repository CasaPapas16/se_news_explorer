import "./SearchForm.css";

function SearchForm({ onSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const searchTerm = String(formData.get("search") ?? "").trim();

    if (searchTerm) {
      onSearch(searchTerm);
    }
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        className="search-form__input"
        type="search"
        name="search"
        placeholder="Enter topic"
        aria-label="Search news topics"
        required
      />
      <button className="search-form__button" type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchForm;
