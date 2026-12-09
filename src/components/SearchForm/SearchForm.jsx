import "./SearchForm.css";

function SearchForm() {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        className="search-form__input"
        type="search"
        name="search"
        placeholder="Nature"
        aria-label="Search news topics"
      />
      <button className="search-form__button" type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchForm;
