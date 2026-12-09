import { useState, useEffect } from "react";

function BookList({ query }) {
  const [books, setBooks] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setBooks([]);
      setLoading(false);
      return;
    }

    async function fetchBooks() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const json = await response.json();
        setBooks(json.docs);
      } catch (err) {
        setError(err.message || "Something went wrong while fetching books.");
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, [query]);

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>Error: {error}</p>;
  }

  if (!books || books.length === 0) {
    return <p>No books found.</p>;
  }

  return (
    <ul>
      {books.map((book) => (
        <li key={book.key}>{book.title}</li>
      ))}
    </ul>
  );
}

function App() {
  const [liveQuery, setLiveQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("react");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = liveQuery.trim();
    if (!trimmed) return;
    setSubmittedQuery(trimmed);
  }

  return (
    <div>
      <h1>Book List</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="book-search">Search for books</label>
        <input
          id="book-search"
          type="text"
          value={liveQuery}
          onChange={(event) => setLiveQuery(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      <BookList query={submittedQuery} />
    </div>
  );
}

export default App;