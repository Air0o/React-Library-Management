import { useState } from 'react'
import BookForm from '../components/BookForm'
import BookCard from '../components/BookCard'
import './App.css'
import BookArray from '../components/BookArray'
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
    <div>
      <h2>Library Management</h2>

      <AddBookMenu
        book={book}
        updateBook={updateBook}
        onBookAdded={() => setLibraryRefreshKey((key) => key + 1)}
      />
      <LibraryMenu 
        refreshKey={libraryRefreshKey} 
        setRefreshKey={setLibraryRefreshKey}
      />


    </div>
  );
}
