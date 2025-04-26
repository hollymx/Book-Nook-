//This page enables users to search for books by title, author etc

import React, {useState} from 'react';
import BookSearch from '../../Components/BookSearch'; // Import BookSearch component
import { Container, Typography, Box } from '@mui/material'; // Import MUI components
import BookIcon from '@mui/icons-material/Book'; //Import book icon
import BottomNav from '../../Components/BottomNav'; //Import bottom nav buttons component
import FilterPanel from '../../Components/FilterPanelSearch'; //Import FilterSearch component

export default function SearchPage() {
  const [filters, setFilters] = useState({
    genres: [],
    tropes: [],
    spice: 0,
  })
  return (
    <Container maxWidth="lg" sx={{ paddingTop: 4 }}>
      <Box
      sx={{
        backgroundColor: '#ffffff',
        padding: '1rem',
        borderRadius: '10px',
        textAlign: 'center',
        marginBottom: '2rem',
        boxShadow: 3
      }}
      >
        <BookIcon sx={{ marginRight: '10px', color: '#6eb177' }} />
        <Typography
        variant="h3"
        >
          BookNook
          </Typography>
      </Box>

      <Typography variant="h2" align="center" gutterBottom>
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
          <FilterPanel filters={filters} setFilters={setFilters} />
        <BookSearch /> 
      </Box>
      <BottomNav />
    </Container>
  );
}

