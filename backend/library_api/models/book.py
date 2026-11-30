from pydantic import BaseModel

class Book(BaseModel):
    isbn: str
    title: str
    author: str
    publish_year: int
