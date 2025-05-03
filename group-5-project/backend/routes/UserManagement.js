const express = require('express');
const bcrypt = require('bcryptjs');
const authMiddleware = require('../middleware/auth');
const router = express.Router();
const pool = require("../connection");

// Getting the user profile and returning error messages if user ID is incorrect
router.get('/profile', authMiddleware, async (req, res) => {
    const userID = req.user.id;
    try {
        const [users] = await pool.query('SELECT user_id, username, email, fav_genre_id FROM users WHERE user_id = ?', [userID]);
        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(users[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching profile' });
    }
});


// Updating the user's profile. Error message if unable to update profile
router.put('/profile', authMiddleware, async (req, res) => {
    const userID = req.user.id;
    const { username, email, fav_genre_id } = req.body;

    try {
        await pool.query('UPDATE users SET username = ?, email = ?, fav_genre_id = ? WHERE user_id = ?',
            [username, email,fav_genre_id, userID]);
        res.json({ message: 'Your profile has been updated successfully' });
    } catch (err) {
        console.error('Error updating profile:', err);
        res.status(500).json({ message: 'Server error' });
    }
});


// Updating the password and returning errors if current password incorrect or if unable to update
router.put('/password', authMiddleware, async (req, res) => {
    const userID = req.user.id;
    try {
        const { currentPassword, newPassword } = req.body;

        // First need to verify the current password
        const [users] = await pool.query(
            'SELECT password_hash FROM users WHERE user_id = ?',
            [userID]
        );

        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isMatch = await bcrypt.compare(currentPassword, users[0].password_hash);
        if (!isMatch) {
            return res.status(401).json({ message: 'The current password you entered is incorrect' });
        }

        // Hash and then update the new password
        const hashedPassword = await bcrypt.hash(newPassword, 8);
        await pool.query(
            'UPDATE users SET password_hash = ? WHERE user_id = ?',
            [hashedPassword, userID]
        );

        res.json({ message: 'Your password has been updated successfully' });
    } catch (err) {
        console.error('Error in updating your password:', err);
        res.status(503).json({ message: 'We are presently unable to update your password' });
    }
});

// Logging out of the account
router.post('/logout', authMiddleware, (req, res) => {
    res.json({ message: 'You have successfully logged out' });
});


// Fully deleting a user's account 
router.delete('/account', authMiddleware, async (req, res) => {
    const userID = req.user.id;
    const { password } = req.body;

    if (!password) {
        return res.status(401).json({ message: 'Please enter your correct password to delete your account.' });
    }

    try {
        // Get the user's hashed password from the database and compare to the provided password
        const [users] = await pool.query('SELECT password_hash FROM users WHERE user_id = ?', [userID]);

        if (users.length === 0) {
            return res.status(404).json({ message: 'User is not found' });
        }

        const isMatch = await bcrypt.compare(password, users[0].password_hash);

        if (!isMatch) {
            return res.status(401).json({ message: 'Incorrect password' });
        }

        // Deleting the profile/account
        await pool.query('DELETE FROM users WHERE user_id = ?', [userID]);

        res.json({ message: 'Your account has now been deleted' });
    } catch (err) {
        console.error('Error deleting account:', err);
        res.status(500).json({ message: 'Internal server error. Cannot currently delete account.' });
    }
});

module.exports = router;
