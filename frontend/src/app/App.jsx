import { useState } from 'react'
import BookForm from '../components/BookForm'
import BookCard from '../components/BookCard'
import './App.css'
import BookArray from '../components/BookArray'
import AddBookMenu from '../components/AddBookMenu'
import LibraryMenu from '../components/LibraryMenu'


export default function App() {
  const [response, setResponse] = useState({ status: "", statusText: "", body: {} })
  const [book, setBook] = useState({ isbn: "", title: "", author: "", publish_year: "" })
  const [library, setLibrary] = useState([])
  const [libraryRefreshKey, setLibraryRefreshKey] = useState(0)


  const request = async (url, options) => {
    try {
      const response = await fetch(url, options)
      const responseText = await response.text()
      let body = responseText

      if (responseText) {
        try {
          body = JSON.parse(responseText)
        } catch {
          // Keep non-JSON responses as text.
        }
      }

      if (
        response.ok &&
        body &&
        typeof body === "object" &&
        !Array.isArray(body) &&
        ["isbn", "title", "author", "publish_year"].every((field) => field in body)
      ) {
        setBook({
          isbn: String(body.isbn),
          title: String(body.title),
          author: String(body.author),
          publish_year: String(body.publish_year)
        })
      }

      setResponse({
        status: response.status,
        statusText: response.statusText,
        body: body
      })
    } catch (error) {
      setResponse({
        status: "",
        statusText: "Request failed",
        body: error instanceof Error ? error.message : String(error)
      })
    }
  }

  const get = () => request(`http://localhost:8090/api/books/${book.isbn}`)
  const put = () => request("http://localhost:8090/api/books",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...book,
        publish_year: Number(book.publish_year)
      })
    })
  const del = () => request(`http://localhost:8090/api/books/${book.isbn}`, { method: "DELETE" })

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
      <LibraryMenu refreshKey={libraryRefreshKey} />


    </div>
  );
}
