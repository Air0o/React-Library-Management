import { useState } from 'react'
import './App.css'
import AddBookMenu from '../components/AddBookMenu'
import LibraryMenu from '../components/LibraryMenu'

export default function App() {
  const [book, setBook] = useState({ isbn: "", title: "", author: "", publish_year: "" })
  const [libraryRefreshKey, setLibraryRefreshKey] = useState(0)

  const updateBook = (event) => {
    const { name, value } = event.target
    setBook((currentBook) => ({ ...currentBook, [name]: value }))
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-title">Library Management</h1>
        <AddBookMenu
          book={book}
          updateBook={updateBook}
          onBookAdded={() => setLibraryRefreshKey((key) => key + 1)}
        />
      </header>
      <main className="app-main">
        <LibraryMenu
          refreshKey={libraryRefreshKey}
          setRefreshKey={setLibraryRefreshKey}
        />
      </main>
    </div>
  );
}
