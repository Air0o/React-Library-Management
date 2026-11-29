import { useState } from 'react'
import './App.css'

export default function App() {
  const [data, setData] = useState("")

  const request = async (url, options) => {
    try {
      const response = await fetch(url, options)
      setData(await response.text())
    } catch (error) {
      setData(`Request failed: ${error instanceof Error ? error.message : String(error)}`)
    }
  }

  const get = () => request("http://localhost:8090/api/books/2")
  const post = () => request("http://localhost:8090/api/books", { method: "POST" })
  const del = () => request("http://localhost:8090/api/books/2", { method: "DELETE" })

  return (
    <div>
      <p>Tests:</p>
      <button onClick={get}>GET</button>
      <button onClick={post}>POST</button>
      <button onClick={del}>DELETE</button>
      <p>Response: {data}</p>
    </div>
  )
}
