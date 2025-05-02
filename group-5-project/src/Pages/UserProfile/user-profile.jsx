import React from 'react';
import { Box, Grid, Container, Typography, ThemeProvider, CssBaseline, } from '@mui/material';
import BaseLayout from "../../Context/BaseLayout";
import BackButton from '../../Components/BackButton';
import theme from '../../Components/CustomTheme';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import ReadingGoalsChart from '../../Components/ReadingGoalsChart';
import Button from '../../Components/Reusable-Button';




function UserProfile() {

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
          BookNook
          </Typography>
      </Box>
      </Container>

      <Typography
      variant="h2"
      sx={{
        justifyContent:"center", alignItems:"center"
      }}
      >
        Profile
      </Typography>
    

      <Stack direction="row" spacing={2} sx={{ justifyContent:"center", alignItems:"left"}}>
      <Avatar alt="User" src="img" />
      
    </Stack>

    <BackButton />

    <Button label="To Be Read List" to={"/TBR"} />

    <Container maxWidth="lg" sx={{ paddingTop: 4 }}>
        <Box display="flex" flexDirection={"row"} gap={2}>
            <Typography
             variant="h2"
             sx={{
               justifyContent:"center", alignItems:"center"
             }}
             >
                Annual Reading Goals
                </Typography>

                <ReadingGoalsChart />

        </Box>
    </Container>

}
}
    );


export default UserProfile;
