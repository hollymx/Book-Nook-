import React from 'react';
import BookSearch from '../../Components/BookSearch'; // 
import { Container, Typography, Box } from '@mui/material'; // Import MUI components

function SearchPage() {
  return (
    <Container maxWidth="lg" sx={{ paddingTop: 4 }}>
      <Typography variant="h1" align="center" gutterBottom>
        Search for Books
      </Typography>
      
      {/* Box for spacing and alignment */}
      <Box display="flex" justifyContent="center" sx={{ marginBottom: 4 }}>
        <BookSearch /> 
      </Box>
    </Container>
  );
}

export default SearchPage;
