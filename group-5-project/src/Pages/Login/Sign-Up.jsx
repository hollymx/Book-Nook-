import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import TextInput from '../../Components/TextInput';
import Button from '../..Components/Reusable-Button';
import { Container, Box, Typography } from '@mui/material';
import theme from '../../Components/CustomTheme';



function SignUp() {
    return (

        <Container>

            
        <Button>label={`Log In`} to={'/LogIn'}</Button>

        <TextInput> 
        label={First Name}
        name={First Name} 
        type={text}
        placeholder={`Enter First Name Here`}
        </TextInput>
        
        <TextInput> 
        label={Surname}
        name={Surname} 
        type={text}
        placeholder={`Enter Surname Here`}
        </TextInput>

        <TextInput> 
        label={Email Address}
        name={Email Address} 
        type={text}
        placeholder={`Enter Your Email Here`}
        </TextInput>

        <TextInput> 
        label={Choose Password}
        name={Password} 
        type={text}
        placeholder={`Select A Password`}
        </TextInput>



        <TextInput>
        label={Password}
        name={Password}
        type={text}
        placeholder={`Confirm Password Here`}
        </TextInput>



        <Button>label={`Sign Up`} to={'/'}</Button>

        </Container>

    );
}

export default SignUp;