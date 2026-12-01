import BookCard from './BookCard'

export default function BookArray({books}){
    
    return (
        <div>
            <h4>Books:</h4>
            {
                books.map((book) => (
                    <BookCard key={book.isbn} book={book}/>
                ))
            }
        </div>
    );
}