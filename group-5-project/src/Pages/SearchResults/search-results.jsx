import React from 'react';
import {useLocation} from 'react-router-dom'
import BookSearch from '../../Components/BookSearch'// 
import SynopsisBox from '../../Components/SynopsisBox'
import TextInput from '../../Components/TextInput';
import { Container, Typography, Box } from '@mui/material'

function SearchResultsPage() {
  const location = useLocation()
  const {books = [], query = ''} = location.state || []
  
  return (
    <div>
      <div style={{ position: 'absolute', top: 20, left: 20 }}>
        <TextInput
          label="Search"
          name="searchAgain"
          value={query}
          placeholder="Search again..."
        />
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