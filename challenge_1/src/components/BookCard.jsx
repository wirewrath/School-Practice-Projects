export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <h3 className="book-title">{book.title}</h3>
      <p className="book-authors">{book.authors.join(', ')}</p>
    </article>
  );
}