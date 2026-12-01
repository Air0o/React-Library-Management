import BookCard from './BookCard'

export default function BookArray({books, onBookModified}){
    return (
        <div>
            <div className="book-grid">
                {books.map((book) => (
                    <BookCard key={book.isbn} book={book} onBookModified={onBookModified}/>
                ))}
            </div>
        </div>
    );
}