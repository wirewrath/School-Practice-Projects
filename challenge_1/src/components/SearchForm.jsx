export default function SearchForm({
  searchText,
  onSearchTextChange,
  onSearchSubmit,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearchSubmit();
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label className="search-label" htmlFor="book-search">
        Search books
      </label>
      <div className="search-controls">
        <input
          className="search-input"
          id="book-search"
          type="text"
          placeholder="Search books..."
          value={searchText}
          onChange={(event) => onSearchTextChange(event.target.value)}
        />
        <button className="search-button" type="submit">
          Search
        </button>
      </div>
    </form>
  );
}