from fastapi import FastAPI, Response, status
from fastapi.middleware.cors import CORSMiddleware
from library_api.models.book import Book
from library_api.services.libraryService import addBook, getBook, updateBook, removeBook, getLibrary

app = FastAPI()

allowed_origins = ["http://localhost:5173"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/books/{isbn}", status_code=status.HTTP_200_OK)
def GET_Book(isbn, response: Response):
    book = getBook(isbn)
    
    if book is None:
        response.status_code = status.HTTP_404_NOT_FOUND
        
    return book

@app.post("/api/books", status_code=status.HTTP_201_CREATED)
def POST_Book(book: Book, response: Response):
    book = addBook(book)
    
    if book is None:
        response.status_code = status.HTTP_400_BAD_REQUEST
        
    return book

@app.put("/api/books", status_code=status.HTTP_202_ACCEPTED)
def PUT_Book(book: Book, response: Response):
    book = updateBook(book)
    
    if book is None:
        response.status_code = status.HTTP_400_BAD_REQUEST
    return book

@app.delete("/api/books/{bookId}", status_code=status.HTTP_204_NO_CONTENT)
def DELETE_Book(bookId, response: Response):
    book = removeBook(bookId)
    
    if book is None:
        response.status_code = status.HTTP_400_BAD_REQUEST
    return book

@app.get("/api/books", status_code=status.HTTP_200_OK)
def GET_Library():
    return getLibrary()