import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1> Team Introduction</h1>
        <h3> Laura Miller </h3>
        <p> My hobbies include travelling, hiking and reading! I love reading different genres of fiction and getting lost in a good book!</p>

        <h3>Holly MacLeod</h3>
        <p>My favourite hobby is sewing. I do this because I love clothes!</p>

        <h3>Chloe Abbade</h3>
        <p>Some of my favourite hobbies are reading, writing and gaming- anything that lets me dive into new worlds and stories. Fantasy is my favourite genre, and I love keeping track of what I've read (mostly so I can obsess over it later and recommend it to everyone I know).</p>
        <h3> Tasmina Khanom </h3>
        <p> Some of my hobbies include reading and collecting books, crafting, and puzzles. My favourite genres are classic/epic fantasy, sci-fi, and classic lit. </p>
        
        <h3>Amy Clark</h3>
        <p>My hobbies include reading, running, video games and taking trips in my camper van! I'm currently working my way thorugh the Booker Prize 2025 longlist!</p>
        
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;


// Importing required dependencies
const express = require("express");
const mysql = require("mysql2");
const app = express();
const PORT = 3000;
require("dotenv").config(); // To store environment variables

app.listen(PORT, () => {
  console.log(`Book Tracking Server is running on port ${PORT}`);
});

app.use(express.json()); // Parse JSON request bodies

// A simple route to test if the server is running
app.get("/", (req, res) => {
  res.send("Book Tracking Server is running");
});

// Create MySQL connection
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

pool.getConnection((err, connection) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Database connected successfully");
    connection.release();
  }
});

// Define a GET route to retrieve all books
app.get("/books", (req, res) => {
  const { title, author, genre, status, rating, sortBy, order } = req.query; // Extract query params

  // Building SQL query based on filters
  let query = "SELECT * FROM books";
  const conditions = [];
  const values = [];

  if (title) {
    conditions.push("title LIKE ?");
    values.push(`%${title}%`);
  }
  
  if (author) {
    conditions.push("author LIKE ?");
    values.push(`%${author}%`);
  }
  
  if (genre) {
    conditions.push("genre = ?");
    values.push(genre);
  }
  
  if (status) {
    // Check if status is valid
    if (!['to-read', 'in-progress', 'completed', 'abandoned'].includes(status)) {
      return res.status(400).json({ 
        error: "Invalid reading_status filter. Must be one of: to-read, in-progress, completed, abandoned" 
      });
    }
    conditions.push("reading_status = ?");
    values.push(status);
  }
  
  if (rating) {
    // Validate rating filter
    const ratingNum = Number(rating);
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      return res.status(400).json({ 
        error: "Invalid rating filter. Must be a number between 1 and 5" 
      });
    }
    conditions.push("rating = ?");
    values.push(rating);
  }

  if (conditions.length > 0) {
    query += " WHERE " + conditions.join(" AND ");
  }
  
  // Add sorting if specified
  if (sortBy) {
    const allowedSortFields = ['title', 'author', 'genre', 'published_year', 'rating', 'date_added'];
    if (!allowedSortFields.includes(sortBy)) {
      return res.status(400).json({ 
        error: "Invalid sortBy parameter. Allowed values: title, author, genre, published_year, rating, date_added" 
      });
    }
    
    const sortOrder = order && order.toLowerCase() === 'desc' ? 'DESC' : 'ASC';
    query += ` ORDER BY ${sortBy} ${sortOrder}`;
  }

  // Execute the query and send the result
  pool.query(query, values, (err, results) => {
    if (err) {
      console.error("Error fetching books:", err);
      res.status(500).json({ error: "Error fetching books" });
      return;
    }
    res.json(results);
  });
});

// Define a GET route to retrieve a specific book by ID
app.get("/books/:id", (req, res) => {
  const { id } = req.params;
  
  const query = "SELECT * FROM books WHERE id = ?";
  
  pool.query(query, [id], (err, results) => {
    if (err) {
      console.error("Error fetching book:", err);
      res.status(500).json({ error: "Error fetching book" });
      return;
    }
    
    if (results.length === 0) {
      res.status(404).json({ message: "Book not found" });
      return;
    }
    
    res.json(results[0]);
  });
});

// Define a POST route to add a new book
app.post("/books", (req, res) => {
  const { title, author, genre, pages, published_year, reading_status, notes, rating, current_page } = req.body;

  // Validate reading_status if provided
  if (reading_status && !['to-read', 'in-progress', 'completed', 'abandoned'].includes(reading_status)) {
    return res.status(400).json({ 
      error: "Invalid reading_status. Must be one of: to-read, in-progress, completed, abandoned" 
    });
  }

  // Validate rating if provided (between 1-5)
  if (rating !== undefined && rating !== null && (rating < 1 || rating > 5 || !Number.isInteger(Number(rating)))) {
    return res.status(400).json({ 
      error: "Rating must be a whole number between 1 and 5 or null" 
    });
  }

  // Insert query to add a new book
  const query =
    "INSERT INTO books (title, author, genre, pages, published_year, reading_status, notes, rating, current_page, date_added) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())";
  const values = [
    title, 
    author, 
    genre, 
    pages || null, 
    published_year || null, 
    reading_status || 'to-read', 
    notes || null, 
    rating || null, 
    current_page || 0
  ];

  // Execute the insert query
  pool.query(query, values, (err, result) => {
    if (err) {
      console.error("Error adding book:", err);
      res.status(500).json({ error: "Error adding book" });
      return;
    }
    res
      .status(201)
      .json({ message: "Book added successfully", bookId: result.insertId });
  });
});

// Define a PUT route to update an existing book
app.put("/books/:id", (req, res) => {
  const { id } = req.params;
  const { title, author, genre, pages, published_year, reading_status, notes, rating, current_page } = req.body;

  // Validate reading_status if provided
  if (reading_status && !['to-read', 'in-progress', 'completed', 'abandoned'].includes(reading_status)) {
    return res.status(400).json({ 
      error: "Invalid reading_status. Must be one of: to-read, in-progress, completed, abandoned" 
    });
  }

  // Validate rating if provided (between 1-5)
  if (rating !== undefined && rating !== null && (rating < 1 || rating > 5 || !Number.isInteger(Number(rating)))) {
    return res.status(400).json({ 
      error: "Rating must be a whole number between 1 and 5 or null" 
    });
  }

  // Update query to modify the book
  const query = `UPDATE books SET title = ?, author = ?, genre = ?, pages = ?, published_year = ?, reading_status = ?, notes = ?, rating = ?, current_page = ?, last_updated = NOW() WHERE id = ?`;
  const values = [
    title, 
    author, 
    genre, 
    pages || null, 
    published_year || null, 
    reading_status, 
    notes || null, 
    rating || null, 
    current_page || 0, 
    id
  ];

  // Execute the update query
  pool.query(query, values, (err, result) => {
    if (err) {
      console.error("Error updating book:", err);
      res.status(500).json({ error: "Error updating book" });
      return;
    }
    if (result.affectedRows === 0) {
      res.status(404).json({ message: "Book not found" });
      return;
    }
    res.json({ message: "Book updated successfully" });
  });
});

// Define a PATCH route to update reading status
app.patch("/books/:id/status", (req, res) => {
  const { id } = req.params;
  const { reading_status, current_page, rating } = req.body;

  // Validate reading_status if provided
  if (reading_status && !['to-read', 'in-progress', 'completed', 'abandoned'].includes(reading_status)) {
    return res.status(400).json({ 
      error: "Invalid reading_status. Must be one of: to-read, in-progress, completed, abandoned" 
    });
  }
  
  // Validate rating if provided (between 1-5)
  if (rating !== undefined && rating !== null && (rating < 1 || rating > 5 || !Number.isInteger(Number(rating)))) {
    return res.status(400).json({ 
      error: "Rating must be a whole number between 1 and 5 or null" 
    });
  }

  // Build query based on provided fields
  let query = "UPDATE books SET ";
  const queryParts = [];
  const values = [];
  
  if (reading_status !== undefined) {
    queryParts.push("reading_status = ?");
    values.push(reading_status);
  }
  
  if (current_page !== undefined) {
    queryParts.push("current_page = ?");
    values.push(current_page);
  }
  
  if (rating !== undefined) {
    queryParts.push("rating = ?");
    values.push(rating);
  }
  
  // If no fields to update, return error
  if (queryParts.length === 0) {
    return res.status(400).json({ 
      error: "No valid fields to update. Please provide reading_status, current_page, or rating" 
    });
  }
  
  query += queryParts.join(", ");
  query += ", last_updated = NOW() WHERE id = ?";
  values.push(id);

  // Execute the update query
  pool.query(query, values, (err, result) => {
    if (err) {
      console.error("Error updating reading status:", err);
      res.status(500).json({ error: "Error updating reading status" });
      return;
    }
    if (result.affectedRows === 0) {
      res.status(404).json({ message: "Book not found" });
      return;
    }
    res.json({ message: "Book status updated successfully" });
  });
});

// Define a DELETE route to remove a book by its ID
app.delete("/books/:id", (req, res) => {
  const { id } = req.params;

  // Delete query to remove a book
  const query = "DELETE FROM books WHERE id = ?";

  // Execute the delete query
  pool.query(query, [id], (err, result) => {
    if (err) {
      console.error("Error deleting book:", err);
      res.status(500).json({ error: "Error deleting book" });
      return;
    }
    if (result.affectedRows === 0) {
      res.status(404).json({ message: "Book not found" });
      return;
    }
    res.json({ message: "Book deleted successfully" });
  });
});

// Define a GET route to get reading statistics
app.get("/stats", (req, res) => {
  const queries = [
    "SELECT COUNT(*) as total_books FROM books",
    "SELECT COUNT(*) as books_read FROM books WHERE reading_status = 'completed'",
    "SELECT COUNT(*) as books_reading FROM books WHERE reading_status = 'in-progress'",
    "SELECT COUNT(*) as books_to_read FROM books WHERE reading_status = 'to-read'",
    "SELECT genre, COUNT(*) as count FROM books GROUP BY genre ORDER BY count DESC LIMIT 5"
  ];
  
  const stats = {};
  
  // Execute all queries in sequence
  let completedQueries = 0;
  
  queries.forEach((query, index) => {
    pool.query(query, (err, results) => {
      if (err) {
        console.error(`Error fetching stats for query ${index}:`, err);
        if (!res.headersSent) {
          res.status(500).json({ error: "Error fetching reading statistics" });
        }
        return;
      }
      
      switch(index) {
        case 0:
          stats.total_books = results[0].total_books;
          break;
        case 1:
          stats.books_read = results[0].books_read;
          break;
        case 2:
          stats.books_reading = results[0].books_reading;
          break;
        case 3:
          stats.books_to_read = results[0].books_to_read;
          break;
        case 4:
          stats.top_genres = results;
          break;
      }
      
      completedQueries++;
      
      if (completedQueries === queries.length) {
        res.json(stats);
      }
    });
  });
});

// Export the app for testing purposes
module.exports = app;