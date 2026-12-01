import { useEffect, useState } from 'react'
import BookArray from './BookArray'

export default function LibraryMenu({ refreshKey, setRefreshKey}) {
    const [books, setBooks] = useState([])
    const [error, setError] = useState("")

    useEffect(() => {
        const getLibrary = async () => {
            try {
                const response = await fetch("http://localhost:8090/api/books")
                if (!response.ok) {
                    throw new Error(`Failed to load library (${response.status} ${response.statusText})`)
                }

                const body = await response.json()
                if (!Array.isArray(body)) {
                    throw new Error("The library response is not a list of books")
                }

                setBooks(body)
                setError("")
            } catch (requestError) {
                setError(requestError instanceof Error ? requestError.message : String(requestError))
            }
        }

        getLibrary()
    }, [refreshKey])

    return (
        <section className="book-library" aria-labelledby="book-library-title">
            <div className="book-library__heading">
                <h2 className="book-library__title" id="book-library-title">Books</h2>
                <span className="book-library__count" aria-label={`${books.length} books`}>{books.length}</span>
            </div>
            {error && <p className="library-error" role="alert">{error}</p>}
            {!error && books.length === 0 ? (
                <p className="library-empty">No books added yet.</p>
            ) : (
                <BookArray books={books} onBookModified={() => setRefreshKey(refreshKey + 1)} />
            )}
        </section>
    )
}