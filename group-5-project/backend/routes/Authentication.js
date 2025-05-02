const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const PORT = 5000;
const authMiddleware = require('./authMiddleware');
const mysql = require('mysql2/promise'); 
const router = express.Router();
require('dotenv').config();


// create a mysql connection pool
const pool = mysql.createPool({
    host: process.env.db_host,
    user: process.env.db_user,
    password: process.env.db_password,
    database: process.env.db_name,
});

const jwt_secret_key = process.env.jwt_key;

// create a JSON web token
function generateToken(user) {
    return jwt.sign(
        { id: user.id, email: user.email },
        process.env.jwt_key,
        { expiresIn: '7 days' }
    );
}

router.listen(PORT, () => {
    console.log(`BookNook server is running on port ${PORT}`);
});

// signing up as a new user
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;
    //checking to see if a user already exists
    try {
        const [existingEmail] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
        if (existingEmail.length > 0) {
            return res.status(406).json({ message: 'This email address already has a registered account' });
        }

        // hashing the password using bcrypt
        const hashedPassword = await bcrypt.hash(password, 8);
        await pool.query(
            'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        );

        //registration error handling
        res.status(201).json({ message: 'New user created successfully' });
    } catch (err) {
        console.error('Problem registering:', err);
        res.status(501).json({ message: 'Uh oh. Error during registration' });
    }
});

// login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
      const [users] = await pool.query(
          'SELECT * FROM users WHERE email = ?', 
          [email]
        );
    
        if (users.length === 0) {
          return res.status(400).json({ message: 'Invalid input, try again.' });
        }
    
        const user = users[0];

        const passwordMatch = await bcrypt.compare(password, users[0].password_hash);
      if (!passwordMatch) {
          return res.status(401).json({ message: 'Wrong password' });
  }

    
    //creating a JWT token to prove user is logged in
    const token = generateToken(user);
    res.json({ token, user: { id: user.id, email: user.email, username: user.username } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Resetting the password 
router.post('/reset-password', async (req, res) => {
  const { email, newPassword } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(newPassword, 8);
    const [result] = await pool.query(
      'UPDATE users SET password_hash = ? WHERE email = ?',
      [hashedPassword, email]
    );

    res.json({ message: 'Password was reset successfully!' });
  } catch (err) {
    console.error('Error in resetting password:', err);
    res.status(501).json({ message: 'Error during password reset' });
  }
});

// Logging out a user 
router.post('/logout', authMiddleware, (req, res) => {
  res.json({ message: 'You have been successfully logged out' });
});


module.exports = router;