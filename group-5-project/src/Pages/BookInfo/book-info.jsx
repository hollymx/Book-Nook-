import React, {useState} from 'react'
import {useLocation} from 'react-router-dom'
import BookSearch from '../../Components/BookSearch'
import { Container, Typography, Box } from '@mui/material'
import BookIcon from '@mui/icons-material/Book'
import BottomNav from '../../Components/BottomNav'
import FilterPanel from '../../Components/FilterPanelSearch'
import SynopsisBox from '../../Components/SynopsisBox'

export default function BookInfoPage() {
  const location = useLocation()
  const {book} = location.state || {}

  if (!book) {
    return <Typography>No book data available.</Typography>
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
          width: '100%'
        }}
        >
          BookNook
          </Typography>
      </Box>
      
      <Box display="flex"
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
        }}>
          <Box sx={{ flex: 2}}>
        <BookSearch />
        </Box>
      </Box>
      <Box sx={{ padding: 4}}>
        <Typography variant="h3">{book.volumeInfo.title}</Typography>
        <Typography variant="h5">by {book.volumeInfo.authors?.join(', ')}</Typography>
        {book.volumeInfo.imageLinks?.thumbnail && (
        <img src ={book.volumeInfo.imageLinks.thumbnail} alt={book.volumeInfo.title} style= {{marginTop: '20px'}} /> )}
        <SynopsisBox description={book.volumeInfo.description} />
      </Box>
      <Box sx={{marginTop: 'auto'}}>
      <BottomNav />
      </Box>
    </Container>
  );
}
