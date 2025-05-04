import React from 'react'
import { useLocation } from 'react-router-dom'
import { Box, Typography, Container } from '@mui/material'
import BookIcon from '@mui/icons-material/Book'
import BackButton from '../../Components/BackButton'
import BookSearch from '../../Components/BookSearch'
import ReadingGoalsChart from '../../Components/ReadingGoalsChart'

export default function TBRPage() {
  const location = useLocation()
  const { book } = location.state || {}

  if (!book) {
    return <Typography variant="h4" align="center">No book data found. 
      Only registered users are able to view their To Be Read List</Typography>
  }

  return (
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
          alignItems: 'center',
        }}
      >
        <BookIcon sx={{ fontSize: 50, marginRight: 2, color: '#6eb177' }} />
        <Typography
          variant="h2"
          sx={{
            borderBottom: '4px solid #6eb177',
            paddingBottom: '4px',
            width: '100%',
          }}
        >
          BookNook
        </Typography>
      </Box>

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="flex-start"
        flexDirection="row"
        flexWrap="wrap"
        sx={{
          marginBottom: 4,
          padding: 2,
          backgroundColor: 'background.paper',
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Box sx={{ flex: 2 }}>
          <BookSearch />
          <Box sx={{flex: 2, marginTop: 2}}>
          <BackButton />
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          padding: 4,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 4,
          flexWrap: 'wrap',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
           
          <Box sx={{ flex: 1, textAlign: 'left' }}>
           
            <Typography variant="h4" gutterBottom>
              Successfully added to TBR!
            </Typography>
          </Box>

          <Box sx={{ flex: 1, textAlign: 'right' }}>
            {book && (
              <>
                <img
                  src={book.image}
                  alt={book.title}
                  style={{ maxWidth: '150px', marginBottom: '1rem' }}
                />
                <Typography variant="h5">{book.title}</Typography>
                <Typography variant="subtitle1" gutterBottom>
                  by {book.author}
                </Typography>
              </>
            )}
          </Box>
        </Box>

        <Box sx={{ width: '100%', textAlign: 'center' }}>
          <ReadingGoalsChart />
        </Box>
      </Box>
    </Container>
  )
}

