import React, { useState } from 'react';
import TextInput from '../../Components/TextInput';
import Button from '../../Components/Reusable-Button';
import { Container, Box, Typography, Checkbox, FormControlLabel, Alert } from '@mui/material';
import theme from '../../Components/CustomTheme';
import { useNavigate } from 'react-router-dom';


function LogIn() {

    const navigate = useNavigate();
   
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = () => {
        if (!email || !password) {
            setError('Both Email and Password is Required');
            return;
        }

        // Error handling above if email and password is not entered

        setError('');
        console.log('Logging in with:', { email, password, rememberMe });
        navigate('/');

        // After successful log in, redirecting to homepage on the condition that the email and password is correct.
 };
        return (

        <Container maxWidth="sm" sx={{ mt: 4}}>
            <Typography variant="h4" align='center' gutterBottom>
                Log In
            </Typography>

            <Box display="flex" flexDirection="column" gap={2}>
                {error && <Alert severity="error">{error}</Alert>}



            
        <TextInput
        label="Email Address"
        name="email"
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter Email Address Here"
        />
        
        <TextInput
        label="Password"
        name="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter Password Here"
        />

        <FormControlLabel
        control={
            <Checkbox
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            color="primary"
            />
        }

        label="Remember Me"

        />

        <Button label="Log In" onClick={handleLogin} />

        <Button label="Sign Up" to={"/SignUp"} />

        </Box>

        </Container>

    );
}

export default LogIn;