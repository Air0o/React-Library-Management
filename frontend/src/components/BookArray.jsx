import BookCard from './BookCard'

export default function BookArray({books}){
    return (
        <div>
            <div className="book-grid">
                {books.map((book) => (
                    <BookCard key={book.isbn} book={book}/>
                ))}
            </div>
        </div>
    );
}