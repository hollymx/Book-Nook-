import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import {Box, Grid, Container, Typography, ThemeProvider } from '@mui/material';
import BookCard from './BookCard';
import BookSearch from '../../Components/BookSearch';
import Button from './Reusable-Button';
import LabelBottomNavigation from '../../Components/BottomNav';
import theme from '../../Components/CustomTheme';

function HomePage() {
    return (
        <ThemeProvider theme={theme}>
        <BookSearch />

        <Container>
            <Typography variant='h4' align='center' gutterBottom>
                Find Your Next Read
            </Typography>
            <Typography variant="h1" align="center" gutterBottom>
                Currently Trending
            </Typography>
        </Container>

<Grid container spacing={2}>
    {BooksLibrary.map((book) => (
        <Grid item xs={4} key={book.id}>
            <BookCard
            id={book.id}
            title={book.title}
            author={book.author}
            image={book.image}
            />
</Grid>
    ))}
    </Grid>

    <Container>
        <Typography variant='h2' align='center' gutterBottom>
            What Would You Like To Read?
        </Typography>
    </Container>


    <Button label={'Explore'} to={'/SearchPage'} />

    <LabelBottomNavigation />

        
        </ThemeProvider>
    
    );
}

export default HomePage;