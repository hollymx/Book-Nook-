const express = require('express');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// initialising the cache to last 30 mins
const NodeCache = require("node-cache");
const bookNookCache = new NodeCache({ stdTTL: 1800 });


const pool = require("../connection");

// Search for books by title or author or genre
router.get('/', async (req, res) => {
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
  router.get('/:id', async (req, res) => {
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