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
            <h3 className="book-library__title" id="book-library-title">Library</h3>
            {error && <p role="alert">{error}</p>}
            <BookArray books={books} onBookModified={() => setRefreshKey(refreshKey+1)} />
        </section>
    )
}