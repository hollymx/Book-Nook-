// Importing required dependencies
const express = require("express");
const mysql = require("mysql2");
const app = express();
const PORT = 5000;
const authMiddleware = require('./authMiddleware');
require("dotenv").config(); // To store environment variables

const router = express.Router();

// MySQL connection pool
const pool = mysql.createPool({
  host: process.env.db_host,
  user: process.env.db_user,
  password: process.env.db_password,
  database: process.env.db_name,
});

// Follow a user
router.post('/follow', authMiddleware, async (req, res) => {
  const followerID = req.user.id;
  const { following_id } = req.body;

  if (followerID === following_id) {
    return res.status(400).json({ message: "You can't follow yourself." });
  }

  try {
    await pool.query(
      `INSERT IGNORE INTO follows (follower_id, following_id) VALUES (?, ?)`,
      [followerID, following_id]
    );
    res.status(200).json({ message: 'Successfully followed user.' });
  } catch (err) {
    console.error('Error following user:', err);
    res.status(500).json({ message: 'Failed to follow user.' });
  }
});

// Unfollow a user
router.delete('/unfollow/:userId', authMiddleware, async (req, res) => {
  const followerID = req.user.id;
  const followingID = req.params.userId;

  try {
    await pool.query(
      `DELETE FROM follows WHERE follower_id = ? AND following_id = ?`,
      [followerID, followingID]
    );
    res.status(200).json({ message: 'Successfully unfollowed user.' });
  } catch (err) {
    console.error('Error unfollowing user:', err);
    res.status(500).json({ message: 'Failed to unfollow user.' });
  }
});

// Get user's followers and following
router.get('/social', authMiddleware, async (req, res) => {
  const userID = req.user.id;

  try {
    const [following] = await pool.query(
      `SELECT u.id, u.username FROM follows f JOIN users u ON f.following_id = u.id WHERE f.follower_id = ?`,
      [userID]
    );

    const [followers] = await pool.query(
      `SELECT u.id, u.username FROM follows f JOIN users u ON f.follower_id = u.id WHERE f.following_id = ?`,
      [userID]
    );

    res.json({ following, followers });
  } catch (err) {
    console.error('Error retrieving social data:', err);
    res.status(500).json({ message: 'Failed to retrieve followers/following.' });
  }
});

module.exports = router;

