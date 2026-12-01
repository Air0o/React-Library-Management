export default function BookForm({updateBook}) {
    return (
        <div className="book-form">
            <div className="book-form__field">
                <label htmlFor="book-isbn">ISBN</label>
                <input id="book-isbn" name="isbn" onChange={updateBook} required />
            </div>
            <div className="book-form__field">
                <label htmlFor="book-title">Title</label>
                <input id="book-title" name="title" onChange={updateBook} required />
            </div>
            <div className="book-form__field">
                <label htmlFor="book-author">Author</label>
                <input id="book-author" name="author" onChange={updateBook} required />
            </div>
            <div className="book-form__field">
                <label htmlFor="book-year">Publish year</label>
                <input id="book-year" name="publish_year" type="number" step="1" onChange={updateBook} required />
            </div>
        </div>
    );
}