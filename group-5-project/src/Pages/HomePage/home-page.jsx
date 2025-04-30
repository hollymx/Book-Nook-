import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Box, Grid, Container, Typography, ThemeProvider, CssBaseline } from '@mui/material';
import BookCard from '../../Components/BookCard';
import BookSearch from '../../Components/BookSearch';
import Button from '../../Components/Reusable-Button';
import LabelBottomNavigation from '../../Components/BottomNav';
import theme from '../../Components/CustomTheme';
import BooksLibrary from '../../Utils/DisplayBooksForHomepage';

function HomePage() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box sx={{ pb: 8 }}>

        <BookSearch />

        <Container>
            <Typography variant='h4' align='center' gutterBottom>
                Find Your Next Read
            </Typography>
            <Typography variant="h5" align="center" gutterBottom>
                Currently Trending
            </Typography>
        </Container>

        <Container sx={{ mt: 2}}>

<Grid container spacing={2}>
    {BooksLibrary.map((book) => (
        <Grid item xs={12} sm={6} md={4} lg={2} key={book.id}>
            <BookCard
            id={book.id}
            title={book.title}
            author={book.author}
            image={book.image}
            />
</Grid>
    ))}
    </Grid>
    </Container>

    <Container sx={{ mt: 4 }}>
        <Typography variant='h5' align='center' gutterBottom>
            What Would You Like To Read?
        </Typography>
        <Box display="flex" justifyContent="center">
            <Button label="Explore" to="/SearchPage" />
            </Box>
    </Container>
    </Box>


    

    <LabelBottomNavigation />

        
        </ThemeProvider>
    
    );
}

export default HomePage;