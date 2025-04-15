# CFG-Group-5-Project

CREATE DATABASE IF NOT EXISTS bookapp;

USE bookapp;

CREATE TABLE IF NOT EXISTS users (

  user_id INT AUTO_INCREMENT PRIMARY KEY,
  
  username VARCHAR(50) UNIQUE NOT NULL,
  
  email VARCHAR(255) UNIQUE NOT NULL,
  
  password VARCHAR(50) NOT NULL,

  fav_genre VARCHAR(50) NOT NULL DEFAULT 'romance' //or make it ENUM('romance', 'fantasy' etc)
  
);

CREATE TABLE IF NOT EXISTS books (

  book_id INT AUTO_INCREMENT PRIMARY KEY,
  
  title VARCHAR(255) NOT NULL,
  
  author VARCHAR(255) NOT NULL,
  
  genre VARCHAR(50) // should this be linked to fav_genre in users somehow?

  description VARCHAR(1000),

  cover_image VARCHAR(255), //URL

  publication_year INT(5)
  
);

CREATE TABLE IF NOT EXISTS user_reads (

  user_id INT,  
  
  book_id INT,   

  status ENUM('to read', 'reading', 'read') NOT NULL DEFAULT 'to read',
  
  start_date DATE,

  end_date DATE,

  PRIMARY KEY (user_id, book_id),
  
  FOREIGN KEY (user_id) REFERENCES users(user_id),

  FOREIGN KEY (book_id) REFERENCES books(book_id)
  
);


CREATE TABLE IF NOT EXISTS reading_goals (

  goal_id INT AUTO_INCREMENT PRIMARY KEY,  
  
  user_id INT,  

  goal_number INT(4),
  
  books_read INT(4) DEFAULT 0,
  
  FOREIGN KEY (user_id) REFERENCES users(user_id)
  
);

CREATE TABLE IF NOT EXISTS reviews (

  review_id INT AUTO_INCREMENT PRIMARY KEY,  
  
  user_id INT,  

  book_id INT,   

  rating INT(1) DEFAULT 0, //not sure how to do this? Not sure how to make it 1-5 only
  
  review VARCHAR(500),
  
  review_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP

  FOREIGN KEY (user_id) REFERENCES users(user_id)

  FOREIGN KEY (book_id) REFERENCES books(book_id)
  
);

CREATE TABLE IF NOT EXISTS recommendations (

  recommendation_id INT AUTO_INCREMENT PRIMARY KEY,  
  
  user_id INT,   

  book_id INT,   

  FOREIGN KEY (user_id) REFERENCES users(user_id)

  FOREIGN KEY (book_id) REFERENCES books(book_id)
  
);

CREATE TABLE IF NOT EXISTS filter (

  filter_id INT AUTO_INCREMENT PRIMARY KEY,  
  
  user_id INT,   

  genre VARCHAR(50), //or should this be ENUM and set filters will i change all to varchar? Should it be linked books table?
  
  author VARCHAR(255),
  
  publication_year INT(4),

  FOREIGN KEY (user_id) REFERENCES users(user_id)
  
);
