export default function BookForm({updateBook}) {
    return (
        <div>
            <label htmlFor="book-isbn">ID</label>
            <input
                id="book-isbn"
                name="isbn"
                onChange={updateBook}
                required
            />
            <br />
            <label htmlFor="book-title">Title</label>
            <input
                id="book-title"
                name="title"
                onChange={updateBook}
                required
            />
            <br />
            <label htmlFor="book-author">Author</label>
            <input
                id="book-author"
                name="author"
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
                onChange={updateBook}
                required
            />
        </div>
    );
}