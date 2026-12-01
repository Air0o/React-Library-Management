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
        <div>
            {
                addingBook ? (<>
                    <BookForm book={book} updateBook={updateBook} />
                    <button onClick={post}>Submit</button>
                    <button onClick={() => setAddingBook(false)}>Cancel</button>
                    {error && <p role="alert">{error}</p>}
                </>) : <button onClick={() => setAddingBook(true)}>ADD BOOK</button>
            }
        </div>
    );
}