import BookCard from './BookCard'

export default function BookArray({books}){
    return (
        <section className="book-library" aria-labelledby="book-library-title">
            <h2 className="book-library__title" id="book-library-title">Your library</h2>
            <div className="book-grid">
                {books.map((book) => (
                    <BookCard key={book.isbn} book={book}/>
                ))}
            </div>
        </section>
    );
}