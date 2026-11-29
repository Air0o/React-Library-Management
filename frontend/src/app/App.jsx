import { useState } from 'react'
import './App.css'

export default function App() {
  const [response, setResponse] = useState("")
  const [book, setBook] = useState({ id: "", title: "" })

  const request = async (url, options) => {
    try {
      const response = await fetch(url, options)
      setResponse(await response.text())
    } catch (error) {
      setResponse(`Request failed: ${error instanceof Error ? error.message : String(error)}`)
    }
  }

  const get = () => request(`http://localhost:8090/api/books/${book.id}`)
  const post = () => request("http://localhost:8090/api/books",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(
        book
      )
    }
  )
  const del = () => request(`http://localhost:8090/api/books/${book.id}`, { method: "DELETE" })

  const updateBook = (event) => {
    const { name, value } = event.target
    setBook((currentBook) => ({ ...currentBook, [name]: value }))
  }

  const submitBook = (event) => {
    event.preventEvent
    post()
  }

  return (
    <div>
      <p>Tests:</p>
      <form onSubmit={submitBook}>
        <label htmlFor="book-id">ID</label>
        <input
          id="book-id"
          name="id"
          value={book.id}
          onChange={updateBook}
          required
        />
        <label htmlFor="book-title">Title</label>
        <input
          id="book-title"
          name="title"
          value={book.title}
          onChange={updateBook}
          required
        />
        <button type="submit">POST</button>
      </form>
      <button type="button" onClick={get}>GET</button>
      <button type="button" onClick={del}>DELETE</button>
      <p>Response: {response}</p>
    </div>
  )
}
