export default function BookCard({book}){
    return (
        <article className="book-card">
            <header className="book-card__header">
                <span className="book-card__eyebrow">Library book</span>
                <h3 className="book-card__title">{book.title}</h3>
            </header>
            <dl className="book-card__details">
                <div className="book-card__detail">
                    <dt>Author</dt>
                    <dd>{book.author}</dd>
                </div>
                <div className="book-card__detail">
                    <dt>Published</dt>
                    <dd>{book.publish_year}</dd>
                </div>
                <div className="book-card__detail book-card__detail--isbn">
                    <dt>ISBN</dt>
                    <dd>{book.isbn}</dd>
                </div>
            </dl>
        </article>
    );
}