export default function BookForm({book, updateBook}) {
    return (
        <div>
            <label htmlFor="book-isbn">ID</label>
            <input
                id="book-isbn"
                name="isbn"
                value={book.isbn}
                onChange={updateBook}
                required
            />
            <br />
            <label htmlFor="book-title">Title</label>
            <input
                id="book-title"
                name="title"
                value={book.title}
                onChange={updateBook}
                required
            />
            <br />
            <label htmlFor="book-author">Author</label>
            <input
                id="book-author"
                name="author"
                value={book.author}
                onChange={updateBook}
                required
            />
            <br />
            <label htmlFor="book-year">Publish year</label>
            <input
                id="book-year"
                name="publish_year"
                type="number"
                step="1"
                value={book.publish_year}
                onChange={updateBook}
                required
            />
        </div>
    );
}