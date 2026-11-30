export default function BookCard({book}){
    
    return (
        <>
            <h5>Book</h5>
            <label htmlFor="isbn">Isbn</label>
            <span id="isbn">{book.isbn}</span>
        </>
    );
}