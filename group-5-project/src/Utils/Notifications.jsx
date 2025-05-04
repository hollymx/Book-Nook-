import React from 'react';
import { Box, Container, Typography, ThemeProvider, CssBaseline, Paper, List, ListItem, ListItemIcon, ListItemText} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import BookIcon from '@mui/icons-material/Book';
import LabelBottomNavigation from '../Components/BottomNav';
import theme from '../Components/CustomTheme';


function Notifications() {

    const features = [
        "Find & Follow Friends",
        "Share To Be Read Lists",
        "Share Your Reading Goals",
        "Start Conversations: Discuss your Favourite Books",
        "Read Your Books On The App",
        "Download the BookNook Mobile App",
        "More Profile Customisation Features"
    ];

    return (

        <ThemeProvider theme={theme}>
        <CssBaseline />

    <Container maxWidth="lg" sx={{ paddingTop: 4, paddingBottom: 8 }}>
  <Box
  sx={{
    display: 'flex', alignItems: 'center', marginBottom: 3,
     }}
  >
    <BookIcon sx={{ fontSize: 50, marginRight: 2, color: '#6eb177' }} />
    <Typography
    variant="h2"
    sx={{
    borderBottom: '4px solid #6eb177',
      paddingBottom: '4px',
    }}
    >
      Notifications
      </Typography>
  </Box>

       
        <Typography variant='h4' align='center' gutterBottom>
            Coming Soon to BookNook!
        </Typography>

        <Paper
        elevation={3}
        sx={{
            backgroundColor: '#fffaf0',
            padding: 3,
            borderRadius: 2,
            marginTop: 2,
        }}
        >
            <List>
                {features.map((feature, index) => (
                    <ListItem key={index}>
                        <ListItemIcon>
                            <StarIcon sx={{ color: '#ffb300' }} />
                        </ListItemIcon>
                        <ListItemText primary={feature} />
                    </ListItem>
                ))}
            </List>
        </Paper>
        </Container>
       
        <LabelBottomNavigation />



       </ThemeProvider>

       



    );
}


export default Notifications;