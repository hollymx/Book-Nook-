import React from 'react';
import {
  Box, Grid, Container, Typography, ThemeProvider, CssBaseline, Avatar, Button as MuiButton
} from '@mui/material';
import BaseLayout from "../../Context/BaseLayout";
import BackButton from '../../Components/BackButton';
import theme from '../../Components/CustomTheme';
import ReadingGoalsChart from '../../Components/ReadingGoalsChart';
import BookCard from '../../Components/BookCard';
import avatar from '../../Assets/avatar.webp';
import revengers from '../../Assets/revengers.png';
import raven from '../../Assets/theraven.png';
import BookIcon from '@mui/icons-material/MenuBook';
import ViewTBRButton from '../../Components/ViewTBRButton';

function UserProfile() {
  const user = {
    name: 'Sylus Qin',
    email: 'Sylus.Qin@onychinus.com',
    totalBooksRead: 15,
    currentlyReading: [
      { id: 13, title: 'The Revengers', author: 'Anonymous', image: revengers },
      { id: 14, title: 'The Raven', author: 'Edgar Allen Poe', image: raven },
    ]
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      

      <Container maxWidth="lg" sx={{ paddingTop: 4 }}>
        {/* Header */}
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
              width: '100%',
            }}
          >
            BookNook Profile
          </Typography>
        </Box>

        {/* User Info */}
        <Box display="flex" alignItems="center" gap={2} mb={4}>
          <Avatar alt={user.name} src={avatar} sx={{ width: 64, height: 64 }} />
          <Box>
            <Typography variant="h6">{user.name}</Typography>
            <Typography variant="body2">{user.email}</Typography>
          </Box>
        </Box>

        {/* Navigation Buttons */}
        <Box display="flex" gap={2} mb={4}>
          <BackButton />
          <ViewTBRButton book={user.currentlyReading[0]} />
        </Box>

        {/* Reading Stats */}
        <Box mb={5}>
          <Typography variant="h3" align='center' gutterBottom>
            Reading Stats
          </Typography>
          <Typography variant="body1" align='center' sx={{ mb: 2 }}>
            Books Read This Year: <strong>{user.totalBooksRead}</strong>
          </Typography>

          <Typography variant="h3" align='center' sx={{ mb: 1 }}>
            Currently Reading:
          </Typography>
          <Grid container spacing={2}>
            {user.currentlyReading.map(book => (
              <Grid item xs={12} md={4} key={book.id}>
                <BookCard
                  id={book.id}
                  title={book.title}
                  author={book.author}
                  image={book.image}
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Goals Chart */}
        <Box mb={5}>
          <Typography variant="h5" align='center' gutterBottom>
            Annual Reading Goals
          </Typography>
          <ReadingGoalsChart />
        </Box> 

        {/* Settings */}
        <Box>
          <Typography variant="h5" gutterBottom>
            Account Settings: Coming Soon
          </Typography>
          <Box display="flex" gap={2} mt={1}>
            <MuiButton variant="outlined" color="primary">Edit Profile</MuiButton>
            <MuiButton variant="outlined" color="primary">Change Password</MuiButton>
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default UserProfile;

// <BaseLayout />