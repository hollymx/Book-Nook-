import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Grid, Container, Typography, ThemeProvider, CssBaseline, IconButton } from '@mui/material';
import BookIcon from '@mui/icons-material/Book';
import BookCard from '../../Components/BookCard';
import BookSearch from '../../Components/BookSearch';
import Button from '../../Components/Reusable-Button';
import LabelBottomNavigation from '../../Components/BottomNav';
import theme from '../../Components/CustomTheme';
import BooksLibrary from '../../Utils/DisplayBooksForHomepage';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

function HomePage() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />

        <Container maxWidth="lg" sx={{ paddingTop: 4 }}>
      <Box
      sx={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3,
         }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <BookIcon sx={{ fontSize: 50, marginRight: 2, color: '#6eb177' }} />
        <Typography
        variant="h2"
        sx={{
        borderBottom: '4px solid #6eb177',
          paddingBottom: '4px',
        }}
        >
          BookNook
          </Typography>
      </Box>
      
       {/* Login/SignUp Button */}
      <Box sx={{ display: 'flex', gap: 2 }}>
        <IconButton
        sx={{ color: '#6eb177' }}
        component={Link}
        to="/LogIn"
        title="Login"
        >
            <LoginIcon />
        </IconButton>

        <IconButton
        sx= {{ color: '#6eb177' }}
        component={Link}
        to="/signUp"
        title="Sign Up"
        >
            <PersonAddIcon />
        </IconButton>
        </Box>
        </Box>
        </Container>

        {/* Main Content */}

        <Box sx={{ pb: 8 }}>

<Box sx={{width: '100%', display: 'flex', justifyContent: 'center'}}>
    <Box sx={{width:'850px', maxWidth: '100% '}}>
        <BookSearch />
    </Box>
</Box>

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
            <Button label="Explore" to="/Search" />
            </Box>
    </Container>
    </Box>


    

    <LabelBottomNavigation />

        
        </ThemeProvider>
    
    );
}

export default HomePage;

{/*}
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
      > Prev code from just under CSS baseline component

<BookIcon sx={{ fontSize: 50, marginRight: 2, color: '#6eb177' }} />
        <Typography
        variant="h2"
        sx={{
        borderBottom: '4px solid #6eb177',
          paddingBottom: '4px',
          width: '100%'
        }}
        > 

<Box sx={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            display: 'flex',
            gap: 2,
        }}
        >  Prev Styling for log in buttons
            <Box sx={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            display: 'flex',
            gap: 2,
        }}
        >
            <IconButton sx={{color: '#6eb177'}} component={Link} to="/logIn" title="Login">
             <LoginIcon />
            </IconButton>
            <IconButton sx={{color: '#6eb177'}} component={Link} to="/signUp" title="Signup">
                <PersonAddIcon />
            </IconButton>
</Box> */}