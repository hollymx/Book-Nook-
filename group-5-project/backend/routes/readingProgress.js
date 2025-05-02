// Importing required dependencies
const express = require("express");
const mysql = require("mysql2");
const app = express();
const PORT = 5000;
require("dotenv").config(); // To store environment variables



const router = express.Router();
// Create MySQL connection pool
const pool = mysql.createPool({
  host: process.env.db_host,
  user: process.env.db_user,
  password: process.env.db_password,
  database: process.env.db_name,
});

// Update reading progress
router.post('/reading-progress', authMiddleware, async (req, res) => {
  const userID = req.user.id;
  const { book_id, current_page } = req.body;

  try {
    await pool.query(
      `UPDATE user_books SET current_page = ? WHERE user_id = ? AND book_id = ?`,
      [current_page, userID, book_id]
    );
    res.status(200).json({ message: 'Reading progress updated.' });
  } catch (err) {
    console.error('Error updating reading progress:', err);
    res.status(500).json({ message: 'Failed to update reading progress.' });
  }
});

// Get reading progress for a specific book
router.get('/reading-progress/:bookId', authMiddleware, async (req, res) => {
  const userID = req.user.id;
  const bookID = req.params.bookId;

  try {
    const [result] = await pool.query(
      `SELECT current_page FROM user_books WHERE user_id = ? AND book_id = ?`,
      [userID, bookID]
    );
    res.json(result[0] || { current_page: 0 });
  } catch (err) {
    console.error('Error fetching reading progress:', err);
    res.status(500).json({ message: 'Failed to fetch reading progress.' });
  }
});

// Set yearly goal
router.post('/goals', authMiddleware, async (req, res) => {
  const userID = req.user.id;
  const { year, goal } = req.body;

  try {
    await pool.query(
      `INSERT INTO reading_goals (user_id, year, goal) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE goal = ?`,
      [userID, year, goal, goal]
    );
    res.status(200).json({ message: 'Goal set successfully.' });
  } catch (err) {
    console.error('Error setting goal:', err);
    res.status(500).json({ message: 'Failed to set goal.' });
  }
});

// Update yearly goal
router.put('/goals', authMiddleware, async (req, res) => {
  const userID = req.user.id;
  const { year, goal } = req.body;

  try {
    await pool.query(
      `UPDATE reading_goals SET goal = ? WHERE user_id = ? AND year = ?`,
      [goal, userID, year]
    );
    res.status(200).json({ message: 'Goal updated successfully.' });
  } catch (err) {
    console.error('Error updating goal:', err);
    res.status(500).json({ message: 'Failed to update goal.' });
  }
});

// Get user's goal
router.get('/goals', authMiddleware, async (req, res) => {
  const userID = req.user.id;
  const currentYear = new Date().getFullYear();

  try {
    const [rows] = await pool.query(
      `SELECT goal FROM reading_goals WHERE user_id = ? AND year = ?`,
      [userID, currentYear]
    );
    res.json(rows[0] || { goal: 0 });
  } catch (err) {
    console.error('Error fetching goal:', err);
    res.status(500).json({ message: 'Failed to fetch goal.' });
  }
});

// Get books user has completed this year
router.get('/completed-books', authMiddleware, async (req, res) => {
  const userID = req.user.id;
  const currentYear = new Date().getFullYear();

  try {
    const [books] = await pool.query(
      `SELECT b.id, b.title, b.author, b.cover_image_url
       FROM user_books ub
       JOIN books b ON ub.book_id = b.id
       WHERE ub.user_id = ? AND ub.shelf = 'Read' AND YEAR(ub.completed_at) = ?`,
      [userID, currentYear]
    );
    res.json(books);
  } catch (err) {
    console.error('Error fetching completed books:', err);
    res.status(500).json({ message: 'Failed to fetch completed books.' });
  }
});

module.exports = router;
