//USER PROFILES
//POST route to add new user (registration)
app.post("/users", (req, res) => {
  const { username, email, password_hash, fav_genre_id } = req.body;
  //Insert query to add new user
const query = 
  "INSERT INTO users (username, email, password_hash, fav_genre_id) VALUES (?, ?, ?, ?)";
const values = [username, email, password_hash, fav_genre_id];
  //Excute the insert query
pool.query(query, values, (err, result) => {
  if (err) {
      console.error("Error creating user: ", err);
      res.status(500).json({ error: "Error creating user"});
      return;
    }
  res
  .status(201)
  .json({ message: "User created successfully", user_id: result.insertId});
})
})

//POST user logging in
//npm install bcrypt
const bcrypt = require('bcrypt'); 
app.post("/login", (req, res) => {
  const { email, password } = req.body;
//requirements to log in
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required."});
  }
//Look up user by email
const query = "SELECT * FROM users WHERE email = ?"
pool.query(query, [email], async (err, results) => {
  if (err) {
    console.error("Error logging in user: ", err);
    return res.status(500).json({ error: "Internal server error"});
  }
  if (results.length === 0) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
//Check password
const user = results[0]
const match = await bcrypt.compare(password, user.password_hash)
if (!match) {
  return res.status(401).json({ error: "Invalid email or password" })
}
//Successful log in
  res.status(200).json({ message: "User successfully logged in", user_id: user.user_id, username: user.username, fav_genre_id: user, fav_genre_id})
})
})

//Define a GET route to retrieve user profile
app.get("/users", (req, res) => {
  const { user_id } = req.query;
  //SQL query
  let query = "SELECT * FROM users";
  const conditions = [];
  const values = [];
  if (user_id) {
    conditions.push("user_id = ?");
    values.push(user_id);
  }
  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }
  pool.query(query, values, (err, results) => {
    if (err) {
      console.error("Error fetching user:", err);
      res.status(500).json({ error: "Error fetching user" });
      return;
    }
    res.json(results);
  });
})

//GET route to find user using username (userfriendly rather than backend use)
app.get("/users", (req, res) => {
  const { username } = req.query;
  //SQL query
  let query = "SELECT * FROM users";
  const conditions = [];
  const values = [];
  if (username) {
    conditions.push("username = ?");
    values.push(username);
  }
  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }
  pool.query(query, values, (err, results) => {
    if (err) {
      console.error("Error fetching user:", err);
      res.status(500).json({ error: "Error fetching user" });
      return;
    }
    res.json(results[0] || null);
    //if result is 0 it will return null
  });
})

//GET favourite genre
app.get("/genres", (req, res) => {
  const { genre_name } = req.query;
  //SQL query
  let query = "SELECT * FROM genres";
  const conditions = [];
  const values = [];
  if (genre_name) {
    conditions.push("genre_name = ?");
    values.push(genre_name);
  }
  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }
  pool.query(query, values, (err, results) => {
    if (err) {
      console.error("Error fetching genre:", err);
      res.status(500).json({ error: "Error fetching genre" });
      return;
    }
    res.json(results);
  });
});
// SHELVES

// GET users read shelves
app.get("/users/:user_id/read", (req, res) => {
  const { user_id } = req.params;
  // SQL query
  let query = "SELECT b.* FROM books b JOIN user_shelves us ON b.book_id = us.book_id WHERE us.user_id = ? AND us.shelf_status = 'read' ";
  pool.query(query, [user_id], (err, results) => {
    if (err) {
      console.error("Error fetching read shelf:", err);
      res.status(500).json({ error: "Error fetching read shelf" });
      return;
    }
    res.json(results);
  });
});

// GET currently reading
app.get("/users/:user_id/currently_read", (req, res) => {
  const { user_id } = req.params;
  // SQL query
  let query = "SELECT b.* FROM books b JOIN user_shelves us ON b.book_id = us.book_id WHERE us.user_id = ? AND us.shelf_status = 'currently_reading' ";
  pool.query(query, [user_id], (err, results) => {
    if (err) {
      console.error("Error fetching currently reading shelf:", err);
      res.status(500).json({ error: "Error fetching currently reading shelf" });
      return;
    }
    res.json(results);
  });
});

// GET to read
app.get("/users/:user_id/to_read", (req, res) => {
  const { user_id } = req.params;
  // SQL query
  let query = "SELECT b.* FROM books b JOIN user_shelves us ON b.book_id = us.book_id WHERE us.user_id = ? AND us.shelf_status = 'to_read' ";
  pool.query(query, [user_id], (err, results) => {
    if (err) {
      console.error("Error fetching to read shelf:", err);
      res.status(500).json({ error: "Error fetching to read shelf" });
      return;
    }
    res.json(results);
  });
});

// GET all shelves for user
router.get('/users/:userId/shelves', async (req, res) => {
  const { userId } = req.params;

  try {
    const [rows] = await pool.execute(
      'SELECT * FROM shelves WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    res.status(200).json(rows);
  } catch (err) {
    console.error('Error fetching shelves:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ADD book to shelf
router.post('/shelves/:shelfId/books', async (req, res) => {
  const { shelfId } = req.params;
  const { bookId } = req.body;

  if (!bookId) {
    return res.status(400).json({ error: 'bookId is required in request body' });
  }

  try {
    await pool.execute(
      `INSERT INTO shelf_books (shelf_id, book_id) 
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE shelf_id = shelf_id`,  // Prevent duplicate entries in MySQL
      [shelfId, bookId]
    );

    res.status(201).json({ message: 'Book added to shelf' });
  } catch (error) {
    console.error('Error adding book to shelf:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE book from shelf
router.delete('/shelves/:shelfId/books/:bookId', async (req, res) => {
  const { shelfId, bookId } = req.params;

  try {
    const [result] = await pool.execute(
      `DELETE FROM shelf_books
       WHERE shelf_id = ? AND book_id = ?`,
      [shelfId, bookId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Book not found on shelf' });
    }

    res.status(200).json({ message: 'Book removed from shelf' });
  } catch (error) {
    console.error('Error deleting book from shelf:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// REVIEWS

// GET all reviews for a book
router.get('/books/:bookId/reviews', async (req, res) => {
  const { bookId } = req.params;

  try {
    const [rows] = await pool.execute(
      `SELECT r.review_id, r.rating, r.review_text, r.created_at,
              u.user_id, u.username
       FROM reviews r
       JOIN users u ON r.user_id = u.user_id
       WHERE r.book_id = ?
       ORDER BY r.created_at DESC`,
      [bookId]
    );

    res.status(200).json(rows);
  } catch (err) {
    console.error('Error fetching reviews:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST adding a review
router.post('/books/:bookId/reviews', async (req, res) => {
  const { bookId } = req.params;
  const { userId, rating, reviewText } = req.body;

  // Basic validation
  if (!userId || !rating) {
    return res.status(400).json({ error: 'userId and rating are required' });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO reviews (user_id, book_id, rating, review_text)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE rating = ?, review_text = ?, created_at = CURRENT_TIMESTAMP`,
      [userId, bookId, rating, reviewText || null, rating, reviewText || null]
    );

    res.status(201).json({ message: 'Review submitted successfully', review: result });
  } catch (error) {
    console.error('Error posting review:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT update reviews
router.put('/books/:bookId/reviews/:userId', async (req, res) => {
  const { bookId, userId } = req.params;
  const { rating, reviewText } = req.body;

  if (!rating && !reviewText) {
    return res.status(400).json({ error: 'At least one of rating or reviewText must be provided' });
  }

  try {
    const [result] = await pool.execute(
      `UPDATE reviews
       SET 
         rating = COALESCE(?, rating),
         review_text = COALESCE(?, review_text),
         created_at = CURRENT_TIMESTAMP
       WHERE user_id = ? AND book_id = ?`,
      [rating, reviewText, userId, bookId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }

    res.status(200).json({ message: 'Review updated' });
  } catch (err) {
    console.error('Error updating review:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE review
router.delete('/books/:bookId/reviews/:userId', async (req, res) => {
  const { bookId, userId } = req.params;

  try {
    const [result] = await pool.execute(
      `DELETE FROM reviews
       WHERE book_id = ? AND user_id = ?`,
      [bookId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }

    res.status(200).json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});