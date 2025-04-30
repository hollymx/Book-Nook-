import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import TextInput from '../../Components/TextInput';
import Button from '../..Components/Reusable-Button';
import { Container, Box, Typography } from '@mui/material';
import theme from '../../Components/CustomTheme';



function LogIn() {
    return (

        <Container>

        <TextInput> 
        label={Username}
        name={Username} 
        type={text}
        placeholder={`Enter Username Here`}
        </TextInput>
        
        <TextInput>
        label={Password}
        name={Password}
        type={text}
        placeholder={`Enter Password Here`}
        </TextInput>

        <Button>label={`Log In`} to={'/'}</Button>

        </Container>

    );
}

export default LogIn;