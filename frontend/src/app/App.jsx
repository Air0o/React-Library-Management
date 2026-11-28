import { useEffect, useState } from 'react'
import './App.css'

export default function App() {
  const [data, setData] = useState("")

  useEffect(() => {
    fetch("http://localhost:8090/hello")
    .then((response => response.text()))
    .then((text) => {
      setData(text)
    })
  }, [])

  return (
    <div>
      <p>app</p>
      {data}
    </div>
  )
}
