import React, {useState} from 'react';
import {useLocation} from 'react-router-dom';
import BookSearch from '../../Components/BookSearch';
import { Container, Typography, Box } from '@mui/material';
import BookIcon from '@mui/icons-material/Book';
import BottomNav from '../../Components/BottomNav';
import SynopsisBox from '../../Components/SynopsisBox';
import BackButton from '../../Components/BackButton';
import ReviewBox from '../../Components/ReviewBox';
import ViewTBRButton from '../../Components/ViewTBRButton';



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
    
      <Box sx={{
        padding: 4,
        display: 'flex',
        justifyContent: 'space-between',
        gap: 4,
        flexWrap: 'wrap',
        }}>

       <Box
       sx= {{
        flex: 1,
        minWidth: '300px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start'
        }}
        >
        <BackButton /> 
        

        <Box sx={{ marginTop: 4, width: '100%' }}>
        <SynopsisBox description={book.volumeInfo.description} />
        <Box sx={{ marginTop:4}}>
          <ViewTBRButton book={book} />
          </Box>
  </Box>
</Box>

      
        <Box
        sx={{
          flex:1,
          minWidth: '300px',
          textAlign: 'center'
          }}
          >
          <Typography variant="h3" sx={{marginBottom: 2}}>{book.volumeInfo.title}</Typography>
          <Typography variant="h5" sx={{marginBottom: 4}}>by {book.volumeInfo.authors?.join(', ')}</Typography>
          {book.volumeInfo.imageLinks?.thumbnail && (
          <img src ={book.volumeInfo.imageLinks.thumbnail}
          alt={book.volumeInfo.title}
          style= {{width: '100%', maxWidth: '150px', height: 'auto', borderRadius: '8px'}}/>
          )}
          </Box>
        </Box>
        
      <Box sx={{
        backgroundColor: '#ffffff',
        borderRadius: 2,
        boxShadow: 3,
        padding: 1
        }}>
        <ReviewBox />
      </Box>

      <Box sx={{marginTop: 'auto'}}>
      <BottomNav />
      </Box>
    </Container>
  );
}
