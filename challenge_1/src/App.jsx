import { useState, useEffect } from 'react';
import SearchForm from './components/SearchForm';
import BookList from './components/BookList';
import './App.css';

function App() {
  const [searchText, setSearchText] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!submittedQuery) return;

    async function fetchBooks() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(submittedQuery)}`
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();

        const mappedBooks = (data.docs || []).map((doc) => ({
          id: doc.key,
          title: doc.title,
          authors: doc.author_name || [],
          coverUrl: doc.cover_i
            ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
            : null,
        }));

        setBooks(mappedBooks);
      } catch (err) {
        setError(err.message || 'Something went wrong fetching books');
        setBooks([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchBooks();
  }, [submittedQuery]);

  function handleSearchTextChange(newText) {
    setSearchText(newText);
  }

  function handleSearchSubmit() {
    setSubmittedQuery(searchText);
    console.log('Submitted query', searchText);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Book Finder</h1>
      </header>

      <main className="app-main">
        <SearchForm
          searchText={searchText}
          onSearchTextChange={handleSearchTextChange}
          onSearchSubmit={handleSearchSubmit}
        />

        {isLoading ? (
          <p className="status-message">Loading books...</p>
        ) : error ? (
          <p className="status-message status-error">Error: {error}</p>
        ) : books.length === 0 && submittedQuery ? (
          <p className="status-message">
            No books found for "{submittedQuery}".
          </p>
        ) : (
          <BookList books={books} />
        )}
      </main>
    </div>
  );
}

export default App;