import BookCard from './BookCard';

export default function BookList({ books }) {
  return (
    <section className="book-list">
      <h2 className="book-list-title">Results</h2>
      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}