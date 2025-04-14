import React, {useState} from 'react'
import TextInput from '/TextInput.jsx'

function bookSearch() {
  const [query, setQuery] = useState('')
  const [books, setBooks] = useState([])

  function handleSearch() {
    fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}`)
    .then(res => res.json())
    .then(data => {
      if (data.items) {
        setBooks(data.items)
      } else {
        setBooks([])
      }
      })
      .catch(err => {
        console.log('Error:', err)
      })
    }


return (
  <div>
    <TextInput
    label="Search for a book"
    name="bookSearch"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Type a book title"
    />

    <button onClick={handleSearch}>Search</button>

    <div id="results">
      {books.map((book) => (
        <div key={book.id}>
          <h4>{book.volumeInfo.title}</h4>
          <p>{book.volumeInfo.authors ? book.volumeInfo.authors.join(', ') : 'Unknown author'}</p>
          {book.volumeInfo.imageLinks && (
            <img src={book.volumeInfo.imageLinks.thumbnail} alt = "Book cover" />
          )}
          </div>
        ))}
          </div>
          </div>
)
}

export default bookSearch
