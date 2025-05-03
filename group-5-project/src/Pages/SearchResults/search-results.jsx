import React, {useState} from 'react';
import {Link, useLocation} from 'react-router-dom'
import BookSearch from '../../Components/BookSearch'
import SynopsisBox from '../../Components/SynopsisBox'
import BookIcon from '@mui/icons-material/Book'
import BottomNav from '../../Components/BottomNav'
import FilterPanel from '../../Components/FilterPanelSearch'
import { Container, Typography, Box } from '@mui/material'

export default function SearchPage() {
  const [filters, setFilters] = useState({
    genres: [],
    tropes: [],
    spice: 0,
  })

  const location = useLocation()
  const {books = []} = location.state || []
  
  return (
    <>
    <Container maxWidth="lg" sx={{ paddingTop: 4 }}>
      <Box
      sx={{
        display: 'flex',
        textAlign: 'left',
        padding: '1rem',
        borderRadius: '10px',
        textAlign: 'left',
        marginBottom: '2rem',
        flexDirection: 'row',
        alignItems: 'center'
      }}
      >
        <BookIcon sx={{ fontSize: 50, marginRight: 2, color: '#6eb177' }} />
        <Typography
        sx={{
          borderBottom: '4px solid #6eb177',
          paddingBottom: '4px',
          width: '100%'
        }}
        variant="h2"
        >
          BookNook
          </Typography>
      </Box>
      <div style={{ padding: '10px' }}>
    <div style={{ marginBottom: '5px' }}>
      <Box display="flex"
            justifyContent="center"
            alignItems="center"
            flexDirection="row"
            sx={{
              marginBottom: 4,
              padding: 2,
              backgroundColor: 'background.paper',
              borderRadius: 2,
              boxShadow: 3,
              }}>
                <Box sx={{ flex: 1, marginRight: 1}}>
                <BookSearch />
                </Box>
                <Box sx={{ flex: 1, marginLeft: 1}}>
                <FilterPanel filters={filters} setFilters={setFilters} />
                </Box>
      </Box>
    </div>
    </div>
<BottomNav />
</Container>

<Box>
  <Typography
  sx={{
    marginLeft: 4,
  }}
  variant="h3"
  >Results:
  </Typography>
      <div id="results">
        {books.map((book) => (
          <div key={book.id}>
            <p>{book.volumeInfo.authors ? book.volumeInfo.authors.join(', ') : 'Unknown author'}</p>
            <Link
            to="/book-info"
            state={{book}}
            style={{textDecoration: 'none', color: 'inherit'}}>
            <Typography variant="h5" sx={{cursor: 'pointer'}}>{book.volumeInfo.title}</Typography>
            {book.volumeInfo.imageLinks && (
              <img src={book.volumeInfo.imageLinks.thumbnail} alt="Book cover" />
            )}</Link>
            <SynopsisBox description={book.volumeInfo.description} />
          </div>
        ))}
      </div>
    </Box>
    </>
  );
}

