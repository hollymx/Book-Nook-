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

// Tag a book
router.post("/tag", authMiddleware, async (req, res) => {
  const userID = req.user.id;
  const { book_id, tag } = req.body;

  if (!book_id || !tag) {
    return res.status(400).json({ message: "Book ID and tag are required." });
  }

  try {
    await pool.query(
      `INSERT INTO book_tags (user_id, book_id, tag) VALUES (?, ?, ?)`,
      [userID, book_id, tag]
    );
    res.status(201).json({ message: "Tag added successfully." });
  } catch (err) {
    console.error("Error tagging book:", err);
    res.status(500).json({ message: "Failed to add tag to book." });
  }
});

// Search books by tag
router.get("/tag/:tag", authMiddleware, async (req, res) => {
  const userID = req.user.id;
  const { tag } = req.params;

  try {
    const [books] = await pool.query(
      `
      SELECT DISTINCT b.id, b.title, b.author, b.cover_image_url
      FROM book_tags bt
      JOIN books b ON bt.book_id = b.id
      WHERE bt.user_id = ? AND bt.tag = ?
      `,
      [userID, tag]
    );
    res.json(books);
  } catch (err) {
    console.error("Error fetching books by tag:", err);
    res.status(500).json({ message: "Failed to fetch books by tag." });
  }
});

module.exports = router;
