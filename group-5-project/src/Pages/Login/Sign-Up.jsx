import React, { useState } from 'react';
import TextInput from '../../Components/TextInput';
import Button from '../../Components/Reusable-Button';
import { Container, Box, Typography, Alert } from '@mui/material';
import theme from '../../Components/CustomTheme';
import { useNavigate } from 'react-router-dom';




function SignUp() {

    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleSignup = () => {
        if (!username || !email || !password || !confirmPassword) {
            setError('All fields required');
            return;

        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('Please enter a valid email address');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

            if (password !== confirmPassword) {
                setError('Passwords do not match');
                return;
            
        }

        setError('');
        console.log('Signing Up with:', {username, email, password });
        navigate('/');
 };
         
           return (
             <Container maxWidth="sm" sx={{ mt: 4}}>
                        <Typography variant="h4" align='center' gutterBottom>
                            Sign Up
                        </Typography>
            
                        <Box display="flex" flexDirection="column" gap={2}>
                            {error && <Alert severity="error">{error}</Alert>}
        
            

        <TextInput
        label="Username"
        name="username"
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter Username Here"
        />
        
      

        <TextInput
        label="Email Address"
        name="email"
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter Email Here"
        />

        <TextInput
        label="Select a Password"
        name="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Select a Password Here"
        />



        <TextInput
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        placeholder="Confirm Password Here"
        />

      



        <Button label="Sign Up" onClick={handleSignup} disabled={!username || !email || !password || !confirmPassword} />

        <Button label="Log In" to="/LogIn" />

        </Box>

        </Container>

    );
}

export default SignUp;