import { useState } from "react"

function BookDisplay({ book, onEdit, onRemove, removing }) {
    return (
        <>
            <header className="book-card__header">
                <span className="book-card__eyebrow">Library book</span>
                <h3 className="book-card__title">{book.title}</h3>
            </header>
            <dl className="book-card__details">
                <div className="book-card__detail book-card__detail--isbn">
                    <dt>ISBN</dt>
                    <dd>{book.isbn}</dd>
                </div>
                <div className="book-card__detail">
                    <dt>Author</dt>
                    <dd>{book.author}</dd>
                </div>
                <div className="book-card__detail">
                    <dt>Published</dt>
                    <dd>{book.publish_year}</dd>
                </div>
            </dl>
            <div className="book-card__actions">
                <button className="button button--secondary" type="button" onClick={onEdit}>Edit details</button>
                <button className="button button--danger" type="button" onClick={onRemove}>
                    {removing ? "Removing..." : "Remove"}
                </button>
            </div>
        </>
    )
}

function BookEditForm({ book, onSubmit, onCancel, onChange, error, saving, removing }) {
    return (
        <>
            <header className="book-card__header">
                <span className="book-card__eyebrow">Edit book</span>
                <h3 className="book-card__title">{book.title}</h3>
            </header>
            <form className="book-card__form" onSubmit={onSubmit}>
                <label htmlFor={`title-${book.isbn}`}>Title</label>
                <input
                    id={`title-${book.isbn}`}
                    name="title"
                    value={book.title}
                    onChange={onChange}
                    required
                />
                <label htmlFor={`author-${book.isbn}`}>Author</label>
                <input
                    id={`author-${book.isbn}`}
                    name="author"
                    value={book.author}
                    onChange={onChange}
                    required
                />
                <label htmlFor={`publish-year-${book.isbn}`}>Publish year</label>
                <input
                    id={`publish-year-${book.isbn}`}
                    name="publish_year"
                    type="number"
                    step="1"
                    value={book.publish_year}
                    onChange={onChange}
                    required
                />
                <div className="book-card__actions">
                    <button className="button button--primary" type="submit" disabled={saving}>
                        {saving ? "Saving..." : "Save"}
                    </button>
                    <button className="button button--secondary" type="button" onClick={onCancel} disabled={saving}>
                        Cancel
                    </button>
                </div>
                {error && <p className="form-error" role="alert">{error}</p>}
            </form>
        </>
    )
}

export default function BookCard({ book, onBookModified }) {
    const [error, setError] = useState("")
    const [editing, setEditing] = useState(false)
    const [draft, setDraft] = useState(book)
    const [saving, setSaving] = useState(false)
    const [removing, setRemoving] = useState(false)

    const startEditing = () => {
        setDraft(book)
        setError("")
        setEditing(true)
    }

    const updateDraft = (event) => {
        const { name, value } = event.target
        setDraft((currentDraft) => ({ ...currentDraft, [name]: value }))
    }

    const put = async (event) => {
        event.preventDefault()
        setError("")
        setSaving(true)
        try {
            const response = await fetch("http://localhost:8090/api/books", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...draft,
                    publish_year: Number(draft.publish_year)
                })
            })

            if (!response.ok) {
                throw new Error(`Failed to edit book (${response.status} ${response.statusText})`)
            }

            onBookModified()
            setEditing(false)
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : String(requestError))
        } finally {
            setSaving(false)
        }
    }

    const del = async () => {
        setError("")
        setRemoving(true)
        try {
            const response = await fetch("http://localhost:8090/api/books/" + book.isbn,
                {
                    method: "DELETE"
                })

            if (!response.ok) {
                throw new Error(`Failed to remove book (${response.status} ${response.statusText})`)
            }

            onBookModified()
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : String(requestError))
        } finally {
            setRemoving(false)
        }
    }

    return (
        <article className="book-card">
            {editing ? (
                <BookEditForm
                    book={draft}
                    onSubmit={put}
                    onCancel={() => setEditing(false)}
                    onChange={updateDraft}
                    error={error}
                    saving={saving}
                />
            ) : (
                <BookDisplay
                    book={book}
                    onEdit={startEditing}
                    onRemove={del}
                    removing={removing}
                />
            )}
        </article>
    );
}