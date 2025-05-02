const express = require('express');
const mysql = require('mysql2');
const authMiddleware = require('./authMiddleware');
const router = express.Router();
require('dotenv').config();

// initialising the cache to last 30 mins
const NodeCache = require("node-cache");
const bookNookCache = new NodeCache({ stdTTL: 1800 });


// create a mysql connection pool
const pool = mysql.createPool({
    host: process.env.db_host,
    user: process.env.db_user,
    password: process.env.db_password,
    database: process.env.db_name,
    
});

// Search for books by title or author or genre
router.get('/books', async (req, res) => {
    const { search } = req.query;
  
    try {
      const [books] = await pool.query(
        `SELECT id, title, author, genre, cover_image_url, isbn FROM books 
         WHERE title LIKE ? OR author LIKE ? OR genre LIKE ?`,
        [`%${search}%`, `%${search}%`, `%${search}%`]
      );
      res.json(books);
    } catch (err) {
      console.error('Error fetching books:', err);
      res.status(500).json({ message: 'Could not fetch books' });
    }
  });

//getting a book from the cache, otherwise getting it from the DB
  router.get('/books/:id', async (req, res) => {
    const bookId = req.params.id;
  
    // first try to get data from the cache
    const cached = bookNookCache.get(bookId);
    if (cached) {
      return res.json(cached); 
    }
  // if unsuccessful, then use a db query 
    try {
      const [books] = await pool.query('SELECT * FROM books WHERE id = ?', [bookId]);
      if (books.length === 0) {
        return res.status(404).json({ message: 'Sorry, book not found' });
      }
  
      const book = books[0];
      bookNookCache.set(bookId, book); 
      res.json(book);
    } catch (err) {
      res.status(500).json({ message: 'Error fetching this book' });
    }
  });
  module.exports = router;