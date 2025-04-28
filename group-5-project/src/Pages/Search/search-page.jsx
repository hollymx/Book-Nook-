//This page enables users to search for books by title, author etc

import React, {useState} from 'react';
import BookSearch from '../../Components/BookSearch'; // Import BookSearch component
import { Container, Typography, Box } from '@mui/material'; // Import MUI components
import BookIcon from '@mui/icons-material/Book'; //Import book icon
import BottomNav from '../../Components/BottomNav'; //Import bottom nav buttons component
import FilterPanel from '../../Components/FilterPanelSearch'; //Import FilterSearch component
import InspoButton from '../../Components/InspoButton'; //Import inspiration button component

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

      <Typography variant="h3" align="left" gutterBottom>
        Find Your Next Favourite Book
      </Typography>
      
      {/* Box for spacing and alignment */}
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
          <Box sx={{ flex: 1, marginRight: 2 }}>
          <FilterPanel filters={filters} setFilters={setFilters} />
          </Box>
          <Box sx={{ flex: 2}}>
        <BookSearch />
        </Box>
      </Box>
      <InspoButton />
      <Box sx={{marginTop: 'auto'}}>
      <BottomNav />
      </Box>
    </Container>
  );
}

