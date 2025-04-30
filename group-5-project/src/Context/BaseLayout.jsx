import React from 'react';
import { outlet } from 'react-router-dom';
import LabelBottomNavigation from '../Components/BottomNav';
import { Box, Container } from '@mui/material';

function BaseLayout() {
    return (
        <Box sx={{pb: 8 }}>
            <Container maxWidth="md">
                <outlet />
            </Container>
            <LabelBottomNavigation />
        </Box>
    );
}

export default BaseLayout;