const express = require('express');
const router = express.Router();
const pool = require('../db'); // make sure this points to your mysql2/promise pool
const authMiddleware = require('../middleware/auth');

// Update reading status (shelf)
router.put('/books/:bookId/status', authMiddleware, async (req, res) => {
  const { bookId } = req.params;
  const { shelf } = req.body;
  const userId = req.user.id;

  try {
    const [result] = await pool.query(
      'UPDATE user_books SET shelf = ? WHERE user_id = ? AND book_id = ?',
      [shelf, userId, bookId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Book not found for user.' });
    }

    res.json({ message: 'Reading status updated.' });
  } catch (err) {
    console.error('Error updating status:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

// Update progress (page number)
router.put('/books/:bookId/progress', authMiddleware, async (req, res) => {
  const { bookId } = req.params;
  const { current_page } = req.body;
  const userId = req.user.id;

  try {
    await pool.query(
      'UPDATE user_books SET current_page = ? WHERE user_id = ? AND book_id = ?',
      [current_page, userId, bookId]
    );

    res.json({ message: 'Progress updated.' });
  } catch (err) {
    console.error('Error updating progress:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

// Log reading session
router.post('/books/:bookId/log', authMiddleware, async (req, res) => {
  const { bookId } = req.params;
  const { pages_read, percent_complete, notes } = req.body;
  const userId = req.user.id;

  try {
    await pool.query(
      'INSERT INTO reading_logs (user_id, book_id, date, pages_read, percent_complete, notes) VALUES (?, ?, CURDATE(), ?, ?, ?)',
      [userId, bookId, pages_read, percent_complete, notes]
    );

    res.json({ message: 'Reading session logged.' });
  } catch (err) {
    console.error('Error logging session:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

// Get reading logs for a book
router.get('/books/:bookId/logs', authMiddleware, async (req, res) => {
  const { bookId } = req.params;
  const userId = req.user.id;

  try {
    const [logs] = await pool.query(
      'SELECT * FROM reading_logs WHERE user_id = ? AND book_id = ? ORDER BY date DESC',
      [userId, bookId]
    );

    res.json(logs);
  } catch (err) {
    console.error('Error fetching logs:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

// Get general reading statistics
router.get('/stats', authMiddleware, async (req, res) => {
  const userId = req.user.id;

  try {
    const [stats] = await pool.query(`
      SELECT 
        COUNT(DISTINCT book_id) AS total_books,
        SUM(pages_read) AS total_pages,
        COUNT(*) AS total_sessions
      FROM reading_logs
      WHERE user_id = ?
    `, [userId]);

    res.json(stats[0]);
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
