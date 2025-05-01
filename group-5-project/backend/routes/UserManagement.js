const express = require('express');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2');
const authMiddleware = require('./authMiddleware');
require('dotenv').config();
const PORT = 5000;

const app = express();

//tells app to use json
app.use(express.json());

// create a mysql connection pool
const pool = mysql.createPool({
    host: process.env.db_host,
    user: process.env.db_user,
    password: process.env.db_password,
    database: process.env.db_name,
    
});



// Getting the user profile and returning error messages if user ID is incorrect
app.get('/profile', authMiddleware, (req, res) => {
    const userID = req.user.id;
    try {
      const [users] = pool.query('SELECT id, username, email, bio, favourite_genre FROM users WHERE id = ?', [userID], (err, results) => {
        if (err) {
          return res.status(500).json({ message: 'Error fetching profile' });
        }
        if (users.length === 0) {
          return res.status(404).json({ message: 'User not found' });
        }
        
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  });
  


// Updating the user's profile. Error message if unable to update profile
app.put('/profile', authMiddleware, (req, res) => {
    const userID = req.user.id;
    const { username, email, bio, favourite_genre } = req.body;
  
    try {
      pool.query('UPDATE users SET username = ?, email = ?, bio = ?, favourite_genre = ? WHERE id = ?', 
        [username, email, bio, favourite_genre, userID], (err, results) => {
          res.json({ message: 'Your profile has been updated successfully' });
      });
    } catch (err) {
      console.error('Error updating profile:', err);
      res.status(500).json({ message: 'Server error' });
    }
  });


  // Updating the password and returning errors if current password incorrect or if unable to update
app.put('/password', authMiddleware, (req, res) => {
    const userID = req.user.id;
    try {
        const { currentPassword, newPassword } = req.body;

        // First need to verify the current password
        const [users] = pool.query(
            'SELECT password_hash FROM users WHERE id = ?',
            [userID]
        );

        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found' });
          }
        

        const isMatch = bcrypt.compare(currentPassword, userID[0].password_hash);
        if (!isMatch) {
            return res.status(401).json({ message: 'The current password you entered is incorrect' });
        }

        // Hash and then update the new password
        const hashedPassword = bcrypt.hash(newPassword, 8);
        pool.query(
            'UPDATE users SET password_hash = ? WHERE id = ?',
            [hashedPassword, userID]
        );

        res.json({ message: 'Your password has been updated successfully' });
    } catch (err) {
        console.error('Error in updating your password:', err);
        res.status(503).json({ message: 'We are presently unable to update your password' });
    }
});
    
 // Fully deleting a user's account 
app.delete('/account', authMiddleware, (req, res) => {
    const userID = req.user.id;
    const { password } = req.body;

    if (!password) {
        return res.status(401).json({ message: 'Please enter your correct password to delete your account.' });
      }

      try {
        // Get the user's hashed password from the database and compare to the provided password
        const [users] = pool.query('SELECT password_hash FROM users WHERE id = ?', [userID]);
    
        if (users.length === 0) {
          return res.status(404).json({ message: 'User is not found' });
        }
    
        const isMatch = bcrypt.compare(password, userID[0].password_hash);
    
        if (!isMatch) {
          return res.status(401).json({ message: 'Incorrect password' });
        }
    
        // Deleting the profile/account
        pool.query('DELETE FROM users WHERE id = ?', [userID]);
    
        res.json({ message: 'Your account has now been deleted' });
      } catch (err) {
        console.error('Error deleting account:', err);
        res.status(500).json({ message: 'Internal server error. Cannot currently delete accpunt.' });
      }
    });
    
    
  