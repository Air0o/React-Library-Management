from library_api.models.book import Book

books = {}

def addBook(book: Book) -> Book:
    if book is None or \
        book.isbn in books.keys():
        return None
    
    books[book.isbn] = book

    return book

def getBook(isbn: str) -> Book:
    if isbn is None or \
        not isbn in books.keys():
        return None
    
    return books[isbn]


def updateBook(book: Book) -> Book:
    if book is None or \
        book.isbn not in books.keys():
        return None
    
    books[book.isbn] = book

    return book

def removeBook(isbn: str) -> Book:
    if isbn is None or \
        isbn not in books.keys():
        return None
    
    return books.pop(isbn)

def getLibrary() -> list[Book]:
    return list(books.values())