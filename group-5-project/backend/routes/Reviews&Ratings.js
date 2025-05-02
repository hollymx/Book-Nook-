const express = require('express');
const mysql = require('mysql2/promise');
const authMiddleware = require('./authMiddleware');
const router = express.Router();
require('dotenv').config();


// create a mysql connection pool
const pool = mysql.createPool({
    host: process.env.db_host,
    user: process.env.db_user,
    password: process.env.db_password,
    database: process.env.db_name,
});

// Adding a review
router.post('/reviews', authMiddleware, async (req, res) => {
    const { book_id, rating, review_text, contains_spoilers} = req.body;
    const userID = req.user.id;
  
    try {
      // Insert the review into reviews table in database
      const [result] = await pool.query(
        'INSERT INTO reviews (user_id, book_id, rating, review_text, contains_spoilers) VALUES (?, ?, ?, ?, ?)',
        [userID, book_id, rating, review_text, contains_spoilers]
      );
  
      res.status(201).json({ message: 'Review added successfully.' });
    } catch (err) {
      console.error('Error adding review:', err);
      res.status(500).json({ message: 'Failed to add review' });
    }
  });
  
  // Edit a review
  router.put('/reviews/:reviewId', authMiddleware, async (req, res) => {
    const reviewID = req.params.reviewId;
    const { rating, review_text, contains_spoilers} = req.body;
    const userID = req.user.id;
  
    try {
      // Check if the review exists and belongs to the user
      const [existingReview] = await pool.query(
        'SELECT * FROM reviews WHERE id = ? AND user_id = ?',
        [reviewID, userID]
      );
  
      if (existingReview.length === 0) {
        return res.status(404).json({ message: 'Review not found' });
      }
  
      // Update the review
      await pool.query(
        'UPDATE reviews SET rating = ?, review_text = ?, contains_spoilers = ? WHERE id = ?',
        [rating, review_text, contains_spoilers, reviewID]
      );
  
      res.json({ message: 'Review updated successfully.' });
    } catch (err) {
      console.error('Error editing review:', err);
      res.status(500).json({ message: 'Failed to update review' });
    }
  });
  
  // Fetch all reviews for a specific book
  router.get('/reviews/book/:bookId', async (req, res) => {
    const bookID = req.params.bookId;
  
    try {
      const [reviews] = await pool.query(
        'SELECT r.id, r.rating, r.review_text, r.contains_spoilers, r.created_at, u.username ' +
        'FROM reviews r ' +
        'JOIN users u ON r.user_id = u.id ' +
        'WHERE r.book_id = ? AND r.contains_spoilers = false', // Only fetch non-spoiler reviews
        [bookID]
      );
  
      if (reviews.length === 0) {
        return res.status(404).json({ message: 'No reviews found for this book' });
      }
  
      res.json({ reviews });
    } catch (err) {
      console.error('Error fetching reviews for the book:', err);
      res.status(500).json({ message: 'Failed to fetch reviews for the book' });
    }
  });
  
  
  
  module.exports = router;