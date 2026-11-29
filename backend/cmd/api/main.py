from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

allowed_origins = ["http://localhost:5173"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Book(BaseModel):
    id: str
    title: str

books = {}

@app.get("/api/books/{bookId}")
def getBook(bookId):
    return books[bookId] if bookId in books.keys() else "Book not found!"

@app.post("/api/books")
def addBook(book: Book):
    books[book.id] = book
    return f"book added: {book}"

@app.delete("/api/books/{bookId}")
def removeBook(bookId):
    return f"delete {bookId}"