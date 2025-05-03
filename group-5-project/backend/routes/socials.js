// Importing required dependencies
const express = require("express");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

const pool = require("../connection");

// Follow a user
router.post("/follow", authMiddleware, async (req, res) => {
  const followerID = req.user.id;
  const { following_id } = req.body;

  if (followerID === following_id) {
    return res.status(400).json({ message: "You can't follow yourself." });
  }

  try {
    await pool.query(
      `INSERT IGNORE INTO user_follows (follower_id, followed_id) VALUES (?, ?)`,
      [followerID, following_id]
    );
    res.status(200).json({ message: "Successfully followed user." });
  } catch (err) {
    console.error("Error following user:", err);
    res.status(500).json({ message: "Failed to follow user." });
  }
});

// Unfollow a user
router.delete("/unfollow/:userId", authMiddleware, async (req, res) => {
  const followerID = req.user.id;
  const followingID = req.params.userId;

  try {
    await pool.query(
      `DELETE FROM user_follows WHERE follower_id = ? AND followed_id = ?`,
      [followerID, followingID]
    );
    res.status(200).json({ message: "Successfully unfollowed user." });
  } catch (err) {
    console.error("Error unfollowing user:", err);
    res.status(500).json({ message: "Failed to unfollow user." });
  }
});

// Get user's followers and following
router.get("/social", authMiddleware, async (req, res) => {
  const userID = req.user.id;

  try {
    const [following] = await pool.query(
      `SELECT u.user_id AS id, u.username FROM user_follows uf JOIN users u ON uf.followed_id = u.user_id WHERE uf.follower_id = ?`,
      [userID]
    );

    const [followers] = await pool.query(
      `SELECT u.user_id AS id, u.username FROM user_follows uf JOIN users u ON uf.follower_id = u.user_id WHERE uf.followed_id = ?`,
      [userID]
    );

    res.json({ following, followers });
  } catch (err) {
    console.error("Error retrieving social data:", err);
    res
      .status(500)
      .json({ message: "Failed to retrieve followers/following." });
  }
});

module.exports = router;
