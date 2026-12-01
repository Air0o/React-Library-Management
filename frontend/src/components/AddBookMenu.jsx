import { useState } from "react"
import BookForm from "./BookForm";

export default function AddBookMenu({ book, updateBook, onBookAdded }) {
    const [addingBook, setAddingBook] = useState(false)
    const [error, setError] = useState("")

    const post = async () => {
        setError("")
        try {
            const response = await fetch("http://localhost:8090/api/books", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...book,
                    publish_year: Number(book.publish_year)
                })
            })

            if (!response.ok) {
                throw new Error(`Failed to add book (${response.status} ${response.statusText})`)
            }

            onBookAdded()
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : String(requestError))
        }
    }


    return (
        <div className="add-book">
            {
                addingBook ? (<>
                    <div className="add-book__panel">
                        <BookForm book={book} updateBook={updateBook} />
                        <div className="add-book__actions">
                            <button className="button button--primary" onClick={post}>Add to shelf</button>
                            <button className="button button--secondary" onClick={() => setAddingBook(false)}>Cancel</button>
                        </div>
                        {error && <p className="form-error" role="alert">{error}</p>}
                    </div>
                </>) : <button className="add-book__trigger" onClick={() => setAddingBook(true)}>Add a book</button>
            }
        </div>
    );
}