import React from 'react';
import { useParams } from 'react-router-dom';
import { Box, Grid, Container, Typography, ThemeProvider, CssBaseline, } from '@mui/material';
import BookIcon from '@mui/icons-material/Book';
import AddToTBRButton from "../../Components/AddToTBRButton";
import BaseLayout from "../../Context/BaseLayout";
import BooksLibrary from '../../Utils/DisplayBooksForHomepage';
import BackButton from '../../Components/BackButton';
import theme from '../../Components/CustomTheme';
import InspoButton from '../../Components/InspoButton';
import BookSearch from '../../Components/BookSearch';


function Trending() {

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
      <Box
      sx={{
        display: 'flex',
        textAlign: 'left',
        padding: '1rem',
        borderRadius: '10px',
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
          BookNook: Trending Books
          </Typography>
      </Box>
      </Container>

      <Box sx={{ flex: 2}}>
        <BookSearch />
        </Box>


    <Container maxWidth="lg" sx={{ paddingTop: 4 }}>
        <Typography variant="h3" gutterBottom align='center'>
            {book.title}
        </Typography>

        <Grid container spacing={4}>
            <Grid item xs={12} md={3}>
                <Box display="flex" flexDirection="column" gap={2}>
                    <BackButton />
                    <AddToTBRButton />
                </Box>
            </Grid>

            <Grid item xs={12} md={4}>
                <Box
                component="img"
                src={book.image}
                alt={`Cover of ${book.title}`}
                sx={{ width: '100%', height: '300', objectFit: 'contain', borderRadius: 2 }}
                />

            </Grid>
        

        <Grid item xs={12} md={5}>
          <Typography variant="h5" gutterBottom>Synopsis</Typography>
          <Typography variant="body1">
            {book.synopsis || 'No synopsis available for this book.'}
          </Typography>
        </Grid>
        </Grid>
    

        <Box mt={4} display="flex" justifyContent="center">
            <InspoButton />
        </Box>
        </Container>
        </ThemeProvider>
    );
}

export default Trending;