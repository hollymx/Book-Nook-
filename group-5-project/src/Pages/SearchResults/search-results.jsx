import React from 'react';
import {useLocation} from 'react-router-dom'
import BookSearch from '../../Components/BookSearch'// 
import SynopsisBox from '../../Components/SynopsisBox'

function SearchResultsPage() {
  const location = useLocation()
  const {books = []} = location.state || []
  
  return (
      <div style={{ padding: '20px' }}>
    <div style={{ marginBottom: '5px' }}>
      <BookSearch />
    </div>

      <div id="results">
        {books.map((book) => (
          <div key={book.id}>
            <h4>{book.volumeInfo.title}</h4>
            <p>{book.volumeInfo.authors ? book.volumeInfo.authors.join(', ') : 'Unknown author'}</p>
            {book.volumeInfo.imageLinks && (
              <img src={book.volumeInfo.imageLinks.thumbnail} alt="Book cover" />
            )}
            <SynopsisBox description={book.volumeInfo.description} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchResultsPage;