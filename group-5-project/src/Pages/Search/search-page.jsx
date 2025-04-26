//This page enables users to search for books by title, author etc

import React from 'react';
import BookSearch from '../../Components/BookSearch'; // Import BookSearch component
import { Container, Typography, Box } from '@mui/material'; // Import MUI components
import BottomNav from '../../Components/BottomNav'; //Import bottom nav buttons component

function SearchPage() {
  return (
    <Container maxWidth="lg" sx={{ paddingTop: 4 }}>
      <Typography variant="h1" align="center" gutterBottom>
        Find Your Next Read
      </Typography>
      
      {/* Box for spacing and alignment */}
      <Box display="flex"
      justifyContent="center"
      alignItems="center"
      flexDirection="column"
      sx={{
        marginBottom: 4,
        padding: 2,
        backgroundColor: 'background.paper',
        borderRadius: 2,
        boxShadow: 3,
        }}>
        <BookSearch /> 
      </Box>
      <BottomNav />
    </Container>
  );
}

export default SearchPage;
