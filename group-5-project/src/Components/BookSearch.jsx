/**
 * This component allows users to search for books using the Google Books API.
 * It is connected to the TextInput component to allow the user to type their search query, includes a button to trigger the search, and a section to display book results including title, author and image.
 * It currenly only fetches and shows results - future improvements include letting users save books to their collection
 */

import React, {useState} from 'react'
import TextInput from './TextInput' // Reusing the text input component
import './BookSearch.css'
import SynopsisBox from './SynopsisBox' //Implementing synopsis box component to display description

function BookSearch() {
  const [query, setQuery] = useState('') // Holds the user's search
  const [books, setBooks] = useState([]) // Stores the results from the Google Books API

  // This function runs when the user clicks the Search button
  function handleSearch() {
    // Makes request to API with user's search
    fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}`)
    .then(res => res.json())
    .then(data => {
      // Updates state with books returned from search
      if (data.items) {
        setBooks(data.items)
      } else {
        // If no books found, clears the results
        setBooks([])
      }
      })
      .catch(err => {
        // Log any errors to the console
        console.log('Error:', err)
      })
    }


return (
  <div>
    <TextInput
    label="Search for a book"
    name="BookSearch"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    onEnter={handleSearch} // Allows user to search by pressing Enter key
    placeholder="Type a book title"
    />

    <button id="searchbutton" onClick={handleSearch}>Search</button>

    {/* This section shows the results of the search */}
    <div id="results">
      {books.map((book) => (
        <div key={book.id}>
          <h4>{book.volumeInfo.title}</h4>

          {/* Displays the author(s) if available */}
          <p>{book.volumeInfo.authors ? book.volumeInfo.authors.join(', ') : 'Unknown author'}</p>

          {/* Displays the book cover if there's an image available */}
          {book.volumeInfo.imageLinks && (
            <img src={book.volumeInfo.imageLinks.thumbnail} alt = "Book cover" />
          )}
              {/* Displays the book synopsis if available */}
          <SynopsisBox description={book.volumeInfo.description}/>
          </div>
        ))}
          </div>
          </div>
)
}

export default BookSearch
