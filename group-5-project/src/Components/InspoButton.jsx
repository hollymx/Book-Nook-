/*A reusable button component which uses the Google Books API to fetch a random book based on the users search history*/ 

import React, { useState } from 'react';
import { Button, Typography, Box } from '@mui/material';

// A button to trigger the book fetching action
function InspoButton({ onClick }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
      <Button
        variant="contained"
        color="primary"
        onClick={onClick}
        sx={{
          fontSize: '16px',
          color: '#fff0f5',
          fontWeight: 'bold',
          backgroundColor: '#6eb177',
          '&:hover': {
            backgroundColor: '#fcd5ce',
          },
        }}
      >
        Can't find what you're looking for? Click here for inspiration!
      </Button>
    </div>
  );
}

const SearchPage = () => {
  const [randomBook, setRandomBook] = useState(null); // Stores the random book data
  const [loading, setLoading] = useState(false); // Tracks the loading state
  const [searchHistory, setSearchHistory] = useState([]); // Stores previous search queries
  const [showFullDescription, setShowFullDescription] = useState(false) //Tracks whether to show full book description

  // Function to fetch a book based on previous searches
  const handleInspoClick = async () => {
    setLoading(true); // Sets loading to true while the data is being fetched

    // Get a random search term from history (or a default term if no history exists)
    const randomSearchTerm = searchHistory.length > 0 
      ? searchHistory[Math.floor(Math.random() * searchHistory.length)]
      : 'fiction';

    try {
      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${randomSearchTerm}&maxResults=1`
      );

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();

      if (data.items && data.items.length > 0) {
        const book = data.items[0];
        const bookDetails = {
          title: book.volumeInfo.title,
          author: book.volumeInfo.authors ? book.volumeInfo.authors.join(', ') : 'Unknown Author',
          description: book.volumeInfo.description || 'No description available',
          image: book.volumeInfo.imageLinks ? book.volumeInfo.imageLinks.thumbnail : null,
        };

        setRandomBook(bookDetails); // Store the fetched book data
      } else {
        throw new Error('No books found');
      }
    } catch (error) {
      console.error('Error fetching book:', error);
      setRandomBook(null); // Reset book data in case of error
    } finally {
      setLoading(false); // Set loading to false after request complete
    }
  };

  // Function to simulate a search and add a term to the search history
  const handleSearch = (searchTerm) => {
    setSearchHistory((prevHistory) => [...prevHistory, searchTerm]);
  };

  //Toggle to show/hide full book description
  const toggleDescription = () => {
    setShowFullDescription((prev)=> !prev)
  }

  return (
    <Box sx={{ paddingTop: 1, textAlign: 'center' }}>
      
      {/* Inspo button triggers book fetch */}
      <InspoButton onClick={handleInspoClick} />

      {/* Show loading text when API is working */}
      {loading && <Typography variant="body1">Loading...</Typography>}

      {/* Display random book details once fetched */}
      {!loading && randomBook && (
        <Box sx={{ marginTop: 3 }}>
          <Typography variant="h6">How about reading:</Typography>
          <Typography variant="h5">{randomBook.title}</Typography>
          <Typography variant="body1">by {randomBook.author}</Typography>
          {randomBook.image && (
            <img
              src={randomBook.image}
              alt={randomBook.title}
              style={{ maxWidth: '100px', marginTop: '10px' }}
            />
          )}
          <Typography variant="body2" sx={{ marginTop: 2 }}>
            {showFullDescription
            ? randomBook.description
          : `${randomBook.description.slice(0,150)}...`}
          </Typography>
          <Button onClick={toggleDescription}
          sx={{ marginTop: 1, fontSize: '14px', color: '#FF4D94', textTransform: 'none', paddingBottom: 8}}
          >{showFullDescription ? 'Show less' : 'Read more'}</Button>
        </Box>
      )}
    </Box>
  );
};

export default SearchPage;
