// Importing required dependencies
const express = require("express");
const authMiddleware = require("../middleware/auth");
const router = express.Router();
const pool = require("../connection");

// Tag a book
router.post("/", authMiddleware, async (req, res) => {
  const userID = req.user.id;
  const { book_id, tag } = req.body;

  if (!book_id || !tag) {
    return res.status(400).json({ message: "Book ID and tag are required." });
  }

  try {
    // Ensure tag exists (insert if new)
    await pool.query(
      `INSERT INTO tags (name)
       VALUES (?)
       ON DUPLICATE KEY UPDATE name = name`,
      [tag]
    );

    // Look up tag_id
    const [[{ tag_id }]] = await pool.query(
      `SELECT tag_id FROM tags WHERE name = ?`,
      [tag]
    );

    // Link
    await pool.query(
      `INSERT INTO book_tags (book_id, tag_id)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE book_id = book_id`,
      [book_id, tag_id]
    );

    res.status(201).json({ message: "Tag added successfully." });
  } catch (err) {
    console.error("Error tagging book:", err);
    res.status(500).json({ message: "Failed to add tag to book." });
  }
});

// Search books by tag
router.get("/:tag", authMiddleware, async (req, res) => {
  const { tag } = req.params;

  try {
    const [books] = await pool.query(
      `SELECT DISTINCT b.id, b.title, b.author, b.cover_image_url
      FROM book_tags bt
      JOIN tags t  ON bt.tag_id = t.tag_id
      JOIN books b ON bt.book_id  = b.id
      WHERE t.name = ?;`,
      [tag]
    );
    res.json(books);
  } catch (err) {
    console.error("Error fetching books by tag:", err);
    res.status(500).json({ message: "Failed to fetch books by tag." });
  }
});

module.exports = router;
