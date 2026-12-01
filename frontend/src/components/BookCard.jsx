export default function BookCard({book}){
    
    return (
        <>
            <h5>{book.title}</h5>
            <label htmlFor="isbn">Isbn: </label>
            <span id="isbn">{book.isbn}</span>
            <br/>
            
            <label htmlFor="author">Author: </label>
            <span id="author">{book.author}</span>
            <br/>
            
            <label htmlFor="publish_year">Publish year: </label>
            <span id="publish_year">{book.publish_year}</span>
        </>
    );
}