import React from 'react';
import { useParams } from 'react-router-dom';
import { Box, Grid, Container, Typography, ThemeProvider, CssBaseline } from '@mui/material';
import AddToTBRButton from "../../Components/AddToTBRButton";
import BaseLayout from "../../Context/BaseLayout";
import BooksLibrary from '../../Utils/DisplayBooksForHomepage';
import BackButton from '../../Components/BackButton';
import theme from '../../Components/CustomTheme';
import InspoButton from '../../Components/InspoButton';

function BookInfo() {

    const { id } = useParams();
    const book = BooksLibrary.find((b) => b.id === parseInt(id));

    if (!book) {
        return <Typography variant="h5" align='center'>Book Not Found</Typography>;
    }


    return (
        <ThemeProvider theme={theme}>
        <CssBaseline />
        <BaseLayout />


    <Container maxWidth="lg" sx={{ paddingTop: 4 }}>
        <Typography variant="h3" gutterBottom align='center'>
            {book.title}
        </Typography>

        <Grid container spacing={4} alignItems="center">
            <Grid item sx={12} md={6}>
                <Box display="flex" flexDirection="column" gap={2}>
                    <BackButton />
                    <AddToTBRButton />
                </Box>
            </Grid>

            <Grid item xs={12} md={6}>
                <Box
                component="img"
                src={book.image}
                alt={`Cover of ${book.title}`}
                sx={{ width: '100%', height: 'auto', borderRadius: 2 }}
                />

            </Grid>
        </Grid>

        <Box mt={4}>
          <Typography variant="h5" gutterBottom>Synopsis</Typography>
          <Typography variant="body1">
            {book.synopsis || 'No synopsis available for this book.'}
          </Typography>
        </Box>

        <Box mt={4} display="flex" justifyContent="center">
            <InspoButton />
        </Box>
        </Container>
        </ThemeProvider>
    );
}

export default BookInfo;
 