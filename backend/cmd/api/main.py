from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

allowed_origins = ["http://localhost:5173"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/books/{bookId}")
def getBook(bookId):
    return f"get {bookId}"

@app.post("/api/books")
def addBook():
    return "post"

@app.delete("/api/books/{bookId}")
def removeBook(bookId):
    return f"delete {bookId}"