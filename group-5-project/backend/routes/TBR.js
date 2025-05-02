const express = require('express');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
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

// Add books to TBR
app.post('/tbr', authMiddleware, async (req, res) => {
    const {userID} = req.user.id;
    const {book_id} = req.body;
  
    try {
      await pool.query(
        'INSERT INTO user_books (user_id, book_id, shelf) VALUES (?, ?, "TBR")',
        [userID, book_id]
      );
      res.status(202).json({ message: 'Book successfully added to your TBR list' });
    } catch (err) {
      console.error('Error adding to TBR list:', err);
      res.status(500).json({ message: 'Failed to add book to  your TBR list' });
    }
  });


  // Delete boks from TBR
  app.delete('/tbr/:bookId', authMiddleware, async (req, res) => {
    const {userID} = req.user.id;
    const {bookID} = req.params.bookId;
  
    try {
      await pool.query(
        'DELETE FROM user_books WHERE user_id = ? AND book_id = ? AND shelf = "TBR"',
        [userID, bookID]
      );
      res.status(200).json({ message: 'Book removed from your TBR list' });
    } catch (err) {
      console.error('Error removing from TBR:', err);
      res.status(503).json({ message: 'Failed to remove book from your TBR list' });
    }
  });
  
  // Fetching a user's TBR list
  app.get('/tbr', authMiddleware, async (req, res) => {
    const userID = req.user.id;
  
    try {
      const [books] = await pool.query(`
        SELECT b.id, b.title, b.author, b.cover_image_url, ub.current_page
        FROM user_books ub
        JOIN books b ON ub.book_id = b.id
        WHERE ub.user_id = ? AND ub.shelf = 'TBR'
      `, [userID]);
  
      res.json(books);
    } catch (err) {
      console.error('Error fetching TBR list:', err);
      res.status(500).json({ message: 'Failed to fetch your TBR list' });
    }
  });
  
  