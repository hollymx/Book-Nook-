CREATE DATABASE IF NOT EXISTS booknook;
USE booknook;

-- Create genres table first (needed for foreign key references)
CREATE TABLE IF NOT EXISTS genres (
  genre_id INT AUTO_INCREMENT PRIMARY KEY,
  genre_name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  fav_genre_id INT REFERENCES genres(genre_id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE books (
    book_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(20) UNIQUE,
    cover_image_url VARCHAR(255),
    genre_id INT REFERENCES genres(genre_id),
    description TEXT,
    publication_date TEXT,
    publisher VARCHAR(100),
    page_count INTEGER,
    star_rating INTEGER CHECK (star_rating BETWEEN 0 AND 5),
    chilli_rating INTEGER CHECK (chilli_rating BETWEEN 0 AND 5), -- Adult content rating (0-5)
    api_id VARCHAR(100) -- ID from external book API if applicable
);

CREATE TABLE reviews (
    review_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
    book_id INTEGER REFERENCES books(book_id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating BETWEEN 1 AND 5) NOT NULL,
    review_text TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, book_id) -- One review per book per user
);

-- Custom shelves for users
CREATE TABLE shelves (
    shelf_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, name) -- Shelf names must be unique per user
);

-- Many-to-many relationship between shelves and books
CREATE TABLE shelf_books (
    shelf_id INTEGER REFERENCES shelves(shelf_id) ON DELETE CASCADE,
    book_id INTEGER REFERENCES books(book_id) ON DELETE CASCADE,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (shelf_id, book_id)
);

-- Default shelves (TBR, Currently Reading, Read)
CREATE TABLE default_shelves (
    default_shelf_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
    shelf_type VARCHAR(20) NOT NULL CHECK (shelf_type IN ('to_read', 'currently_reading', 'read')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, shelf_type)
);

CREATE TABLE default_shelf_books (
    default_shelf_id INTEGER REFERENCES default_shelves(default_shelf_id) ON DELETE CASCADE,
    book_id INTEGER REFERENCES books(book_id) ON DELETE CASCADE,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (default_shelf_id, book_id)
);

-- Reading goals
CREATE TABLE reading_goals (
    goal_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
    year INTEGER NOT NULL,
    target_books INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, year)
);

CREATE TABLE reading_progress (
    progress_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
    book_id INTEGER REFERENCES books(book_id) ON DELETE CASCADE,
    current_page INTEGER,
    status VARCHAR(20) CHECK (status IN ('not_started', 'in_progress', 'completed')),
    start_date DATE,
    finish_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, book_id)
);

-- Many-to-many relationship between books and genres
CREATE TABLE book_genres (
    book_id INTEGER REFERENCES books(book_id) ON DELETE CASCADE,
    genre_id INTEGER REFERENCES genres(genre_id) ON DELETE CASCADE,
    PRIMARY KEY (book_id, genre_id)
);

-- Followers/following relationship
CREATE TABLE user_follows (
    follower_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
    followed_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (follower_id, followed_id),
    CHECK (follower_id != followed_id) -- User cannot follow themselves
);

-- Book tags for enhanced search
CREATE TABLE tags (
    tag_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

-- Many-to-many relationship between books and tags
CREATE TABLE book_tags (
    book_id INTEGER REFERENCES books(book_id) ON DELETE CASCADE,
    tag_id INTEGER REFERENCES tags(tag_id) ON DELETE CASCADE,
    PRIMARY KEY (book_id, tag_id)
);

-- Create indexes for commonly queried columns
CREATE INDEX idx_books_title ON books(title);
CREATE INDEX idx_books_author ON books(author);
CREATE INDEX idx_books_chilli_rating ON books(chilli_rating);
CREATE INDEX idx_reviews_book_id ON reviews(book_id);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);
CREATE INDEX idx_default_shelf_books_book_id ON default_shelf_books(book_id);
CREATE INDEX idx_shelf_books_book_id ON shelf_books(book_id);






INSERT INTO genres (genre_name)
VALUES 
  ('romance'),
  ('fantasy'),
  ('science fiction'),
  ('thriller'),
  ('horror');
INSERT INTO users (username, email, password_hash, fav_genre_id)
VALUES 
  ('zkinrade0', 'kduligal0@indiatimes.com', '$2a$04$.JRd56wCeuW4U7IJrtzQp./nTwO5UEGNo9myRetHTDwmZk4.mgE9W', 1),
  ('aessel1', 'frevens1@spotify.com', '$2a$04$04JzbkMei7OOihk4h3ghLO41lYtS8AgdiO88.muBSiceMD/U161MG', 1),
  ('mhardi2', 'rtadgell2@facebook.com', '$2a$04$bO4VngyFwPMvPMSsFHwA1uPgFmXM0BKl3s.80XFwXCvYFIOMt8ST6', 4),
  ('tdollard3', 'cjoskowitz3@si.edu', '$2a$04$zTgFiM8Q01k5YmqHT9H92uK.5hhz66h9ebHk2UVaHIbY9gLU3TKqK', 5),
  ('qbunton4', 'jcridlan4@com.com', '$2a$04$vx9lN6DfGEZaV9l7mJZXAeWCdnn6Z1gSSs111UDl.qKuZAsqzosMq', 4),
  ('fvoysey5', 'mjarmain5@uiuc.edu', '$2a$04$gqb9tkDri6HULzyMrxiDjeleYC1rE64P06cJvlumI2.aezvf/dA1O', 2),
  ('mbestwall6', 'cmckibbin6@boston.com', '$2a$04$nID0F5mheiuJdUvY.zb0/OxczbR9gZwRVy6WiX5DdXjusY0YfNIDK', 4),
  ('vfancutt7', 'dmeaddowcroft7@technorati.com', '$2a$04$OxT2buM7pMuDW97SSMrJ3ONOIqPg7hnyhwfXlEIx8kmQnAGWv2hAO', 3),
  ('rcherm8', 'jladel8@washingtonpost.com', '$2a$04$Uh.mhkXUS8ukJviUgKW/gu6HU7AKQBrH0nzS43uW48DYLIWqwN/qW', 3),
  ('rlakeman9', 'rwhitehurst9@theglobeandmail.com', '$2a$04$gQGjxHyay2b4C9GEoYAFj.yfam6YBRRhrUuPo7iuSMx1PhRFiIFve', 2),
  ('rtuffeya', 'rhalwarda@posterous.com', '$2a$04$cjGR31.i/2MYTTTiMZ0iJ.sIgMrE5jBcvw1ZYMi7BjRJUXj2eTqv6', 5),
  ('cburgessb', 'afaichneyb@auda.org.au', '$2a$04$C5Ji7MYuGp.bZo20NgJvq.PaE2D4oVP01k4y6Rtz5o2mDjbQqiXKO', 2),
  ('igilluleyc', 'mslaneyc@imgur.com', '$2a$04$mJQU8Un.eI.ykgfmWxSRo.c4d3C4UAyNWBqEDm8zJJBq5B0JluMca', 1),
  ('pgeroldd', 'nbaldettid@histats.com', '$2a$04$JL.V73F7LDUmfrzJ69o7beLxhOEIGWJ2Ak9G.AbChUPUHc8QJSEo.', 5),
  ('sjevonse', 'gbeddine@samsung.com', '$2a$04$v5DbcPC/JoOHyba1BOye2uKSPkx64dHfGCgjH/dOPxwynfyAbr8ta', 3),
  ('bpettingillf', 'rgregorettif@miitbeian.gov.cn', '$2a$04$q24eEJRqD4GjOEXxP.I7uO6I.GcQQfF6nNTJVEuT/BFnXh/j9jrR.', 3),
  ('jandriolig', 'jfullerdg@house.gov', '$2a$04$KTMFZfr6xfoxfXWqOcuMie6Ex.v1DXSKPx6WG4mfJA1ddda/XlqQC', 2),
  ('bbiggansh', 'lsleightholmeh@google.ca', '$2a$04$FyglNujerSDPmIegpEfkU.1elgX/O7EOs0Qa0ndExlmwaLKsBZsjC', 5),
  ('pmacneilleyi', 'mgrigollii@smh.com.au', '$2a$04$51HxZ64aaXSw3GrKFRCR0e.g89np4JWB.Eaesjs.Wxb0/kCABEw0m', 4),
  ('gdannj', 'afolomkinj@who.int', '$2a$04$jRUxGg2R2E.xR8ShRBHLieMRcRa1rgG0lVcfTS9DjRFYtAXfGHtQq', 5),
  ('wstollenk', 'gruppertzk@scientificamerican.com', '$2a$04$S/P.jQT8E.D.Qzq9J9HvguNHfrFVN1a1579yv3LMhNt7GGMMCd9Aa', 4),
  ('eshoubridgel', 'jingledowl@google.com.au', '$2a$04$hyNuNOmv9ciq/dKVoleiaej5W3uzUVO7lu7x6s4bKnDO0/VEn439u', 2),
  ('glhommem', 'rproomm@irs.gov', '$2a$04$mYRdjXl6kPAQBsqaYJB7s.w.aeVK7ljIUwq95wz.WzuHVQtUBXoxy', 1),
  ('agormann', 'mquantickn@domainmarket.com', '$2a$04$f7jzmkZI1d.FP7g1aH/mqe2Mp/p7ct6skMqoQwbNNg4f/RSwQDydG', 5),
  ('mbixleyo', 'eeastwayo@ibm.com', '$2a$04$r250GKh3AIIatUGMjdlQHudyZR4CzWw1lCpljYA61/e6oYIZoJPqS', 1);
  

INSERT INTO books (title, author, isbn, genre_id, description, publication_date, publisher, page_count, star_rating, chilli_rating)    
VALUES
('The Great Gatsby', 'Hadria MacGall', '568437910-9', 1, 'A poignant tale of loss and redemption', '2006-01-01', 'Simon & Schuster', 115, 2, 5),
('The Catcher in the Rye', 'Robinet O''Dare', '147503677-9', 1, 'A hilarious comedy that will make you laugh out loud', '1999-01-01', 'Macmillan', 313, 3, 2),
('Jaws', 'Morry Bloggett', '880187243-7', 1, 'A hilarious comedy that will make you laugh out loud', '1994-01-01', 'Penguin Random House', 377, 0, 4),
('The Middle', 'Jori Adamsson', '005227666-X', 1, 'A gripping thriller that will keep you on the edge of your seat', '2001-01-01', 'Penguin Random House', 429, 2, 4),
('The Kill', 'Conant Borge', '109505271-3', 1, 'A gripping thriller that will keep you on the edge of your seat', '1999-01-01', 'Penguin Random House', 80, 4, 1),
('1984', 'Tania Ivakhnov', '217052769-9', 2, 'A gripping thriller that will keep you on the edge of your seat', '2003-01-01', 'Penguin Random House', 238, 1, 3),
('I Can Feel It Too', 'Joelle Buchanan', '339481168-5', 2, 'A hilarious comedy that will make you laugh out loud', '1995-01-01', 'Simon & Schuster', 56, 1, 4),
('Might Be Enough', 'Marcelline Emanson', '459624801-X', 2, 'A hilarious comedy that will make you laugh out loud', '1989-01-01', 'Hachette Book Group', 111, 1, 3),
('Pride and Prejudice', 'Chrysler MacManus', '695842119-1', 2, 'A heartwarming story about love and friendship', '2004-01-01', 'Simon & Schuster', 155, 3, 0),
('To Kill a Mockingbird', 'Clo Work', '243310235-9', 2, 'A hilarious comedy that will make you laugh out loud', '1994-01-01', 'Macmillan', 80, 1, 1),
('Twist', 'Isabella Curnock', '587305742-7', 3, 'A gripping thriller that will keep you on the edge of your seat', '2006-01-01', 'Simon & Schuster', 30, 1, 2),
('A Million Reasons', 'Micheil Samarth', '355080480-6', 3, 'A gripping thriller that will keep you on the edge of your seat', '2003-01-01', 'HarperCollins', 371, 0, 2),
('The Damned', 'Florri Leverett', '170079178-8', 3, 'A hilarious comedy that will make you laugh out loud', '2004-01-01', 'Hachette Book Group', 60, 0, 5),
('Faith', 'Ekaterina Pyatt', '701193069-8', 3, 'A gripping thriller that will keep you on the edge of your seat', '1993-01-01', 'Simon & Schuster', 341, 3, 1),
('It Was Really You', 'Keriann MacConnal', '915673653-3', 3, 'A heartwarming story about love and friendship', '1990-01-01', 'Simon & Schuster', 139, 2, 4),
('Wish', 'Gerrie Francino', '646615909-4', 4, 'A hilarious comedy that will make you laugh out loud', '1994-01-01', 'Penguin Random House', 481, 0, 3),
('Change', 'Olenolin Cowl', '450157233-7', 4, 'An epic fantasy adventure filled with magic and intrigue', '2012-01-01', 'HarperCollins', 485, 4, 5),
('Wings', 'Trueman Liley', '324602705-6', 4, 'An epic fantasy adventure filled with magic and intrigue', '2003-01-01', 'Hachette Book Group', 363, 1, 4),
('Teeth', 'Fergus Sharkey', '213095638-6', 4, 'A gripping thriller that will keep you on the edge of your seat', '2001-01-01', 'Hachette Book Group', 102, 3, 1),
('House of Files', 'Brad Beden', '423300959-4', 4, 'A gripping thriller that will keep you on the edge of your seat', '1969-01-01', 'Macmillan', 274, 0, 4),
('In You', 'Willy Deards', '378570077-6', 5, 'A gripping thriller that will keep you on the edge of your seat', '2009-01-01', 'Simon & Schuster', 35, 2, 5),
('Alive', 'Loise Hadlow', '450307397-4', 5, 'A heartwarming story about love and friendship', '2012-01-01', 'Simon & Schuster', 64, 1, 5),
('Tinman', 'Ninette Silverton', '750989606-1', 5, 'An epic fantasy adventure filled with magic and intrigue', '2011-01-01', 'HarperCollins', 15, 1, 5),
('Stay Away', 'Josy Gendrich', '292477293-1', 5, 'A poignant tale of loss and redemption', '1992-01-01', 'HarperCollins', 87, 1, 2),
('Naked Lunch', 'Laney Brauner', '990572959-3', 5, 'A heartwarming story about love and friendship', '2006-01-01', 'Simon & Schuster', 388, 4, 4);


-- QUEREIES
-- Books that match a user's favorite genre
SELECT b.*
FROM books b
JOIN users u ON b.genre_id = u.fav_genre_id
WHERE u.user_id = 5;

-- All books of the same genre
SELECT b.title
FROM books b
JOIN genres g ON b.genre_id = g.genre_id
WHERE g.genre_name = 'fantasy';

-- User login / authentication
SELECT user_id, password_hash
FROM users
WHERE email = ?;

-- Who the user is following
SELECT u.user_id, u.username, u.email
FROM users u
JOIN user_follows uf ON u.user_id = uf.followed_id
WHERE uf.follower_id = ?;

-- Who follows the user
SELECT u.user_id, u.username, u.email
FROM users u
JOIN user_follows uf ON u.user_id = uf.follower_id
WHERE uf.followed_id = ?;

-- List followers count
SELECT COUNT(*) AS follower_count
FROM user_follows
WHERE followed_id = ?;

-- List following count
SELECT COUNT(*) AS following_count
FROM user_follows
WHERE follower_id = ?;

-- Search by title
SELECT b.*
FROM books b
WHERE b.title LIKE CONCAT('%', ?, '%');

-- Search by author
SELECT b.*
FROM books b
WHERE b.author LIKE CONCAT('%', ?, '%');

-- Search by tag
SELECT b.*
FROM books b
JOIN book_tags bt ON b.book_id = bt.book_id
JOIN tags t ON bt.tag_id = t.tag_id
WHERE t.name LIKE CONCAT('%', ?, '%');

-- Search by genre
SELECT b.*
FROM books b
JOIN genres g ON b.genre_id = g.genre_id
WHERE g.genre_name LIKE CONCAT('%', ?, '%');

-- List books by genre
SELECT b.*
FROM books b
WHERE b.genre_id = ?;

-- Average rating for book
SELECT AVG(rating) AS avg_rating
FROM reviews
WHERE book_id = ?;

-- User review for a book
SELECT rating, review_text, created_at
FROM reviews
WHERE user_id = ? AND book_id = ?;

-- Books on user shelf
SELECT b.*
FROM books b
JOIN shelf_books sb ON b.book_id = sb.book_id
WHERE sb.shelf_id = ?;

-- Books on default shelf (TBR, Currently Reading, Read)
SELECT b.*
FROM books b
JOIN default_shelf_books dsb ON b.book_id = dsb.book_id
JOIN default_shelves ds ON dsb.default_shelf_id = ds.default_shelf_id
WHERE ds.user_id = ? AND ds.shelf_type = ?; -- shelf_type can be 'to_read', 'currently_reading', or 'read'

-- Track reading progress
SELECT current_page, status, start_date, finish_date
FROM reading_progress
WHERE user_id = ? AND book_id = ?;

-- Yearly reading goal
SELECT year, target_books
FROM reading_goals
WHERE user_id = ?;

-- Amount of books completed in year
SELECT COUNT(*) AS books_completed
FROM reading_progress
WHERE user_id = ? AND status = 'completed' AND YEAR(finish_date) = ?;

-- Books completed in specific date range
SELECT COUNT(*) AS books_completed
FROM reading_progress
WHERE user_id = ? AND status = 'completed' AND finish_date BETWEEN ? AND ?;

-- Get user's reading statistics
SELECT 
    COUNT(CASE WHEN status = 'completed' THEN 1 END) AS total_books_read,
    COUNT(CASE WHEN status = 'in_progress' THEN 1 END) AS books_in_progress,
    COUNT(CASE WHEN status = 'not_started' THEN 1 END) AS books_not_started,
    AVG(DATEDIFF(finish_date, start_date)) AS avg_days_to_finish
FROM reading_progress
WHERE user_id = ?;

-- Books recommended based on user's favorite genre
SELECT b.*
FROM books b
WHERE b.genre_id = (SELECT fav_genre_id FROM users WHERE user_id = ?)
AND b.book_id NOT IN (
    SELECT book_id 
    FROM reading_progress 
    WHERE user_id = ?
);

-- Most popular books (by review count)
SELECT b.*, COUNT(r.review_id) AS review_count, AVG(r.rating) AS avg_rating
FROM books b
LEFT JOIN reviews r ON b.book_id = r.book_id
GROUP BY b.book_id
ORDER BY review_count DESC, avg_rating DESC
LIMIT 10;

-- Books with high adult content rating (chilli_rating)
SELECT *
FROM books
WHERE chilli_rating >= 4
ORDER BY chilli_rating DESC, star_rating DESC;

-- Get all user shelves
SELECT shelf_id, name, description
FROM shelves
WHERE user_id = ?;

-- Count books on each shelf for a user
SELECT s.shelf_id, s.name, COUNT(sb.book_id) AS book_count
FROM shelves s
LEFT JOIN shelf_books sb ON s.shelf_id = sb.shelf_id
WHERE s.user_id = ?
GROUP BY s.shelf_id, s.name;

-- READING PROGRESS

-- Update reading progress (PUT/UPDATE)
UPDATE reading_progress
SET current_page = ?, status = ?, updated_at = CURRENT_TIMESTAMP
WHERE user_id = ? AND book_id = ?;

-- Insert new reading progress (POST/INSERT)
INSERT INTO reading_progress 
(user_id, book_id, current_page, status, start_date)
VALUES (?, ?, ?, ?, CURRENT_DATE)
ON DUPLICATE KEY UPDATE 
current_page = VALUES(current_page), 
status = VALUES(status), 
updated_at = CURRENT_TIMESTAMP;

-- Mark book as completed (PUT/UPDATE)
UPDATE reading_progress
SET status = 'completed', finish_date = CURRENT_DATE, updated_at = CURRENT_TIMESTAMP
WHERE user_id = ? AND book_id = ?;

-- Set yearly reading goal (POST/INSERT)
INSERT INTO reading_goals (user_id, year, target_books)
VALUES (?, ?, ?)
ON DUPLICATE KEY UPDATE target_books = VALUES(target_books);

-- Update yearly reading goal (PUT/UPDATE)
UPDATE reading_goals
SET target_books = ?
WHERE user_id = ? AND year = ?;

-- FOLLOWING/SOCIAL MEDIA

-- Follow user (POST/INSERT)
INSERT INTO user_follows (follower_id, followed_id)
VALUES (?, ?);

-- Unfollow user (DELETE)
DELETE FROM user_follows
WHERE follower_id = ? AND followed_id = ?;

-- TAGS

-- Tag a book (POST/INSERT)
-- First ensure the tag exists, then create the book-tag relationship
-- Step 1: Insert tag if it doesn't exist
INSERT INTO tags (name)
VALUES (?)
ON DUPLICATE KEY UPDATE name = name;

-- Step 2: Get the tag_id (either existing or newly created)
SET @tag_id = (SELECT tag_id FROM tags WHERE name = ?);

-- Step 3: Create book-tag relationship
INSERT INTO book_tags (book_id, tag_id)
VALUES (?, @tag_id)
ON DUPLICATE KEY UPDATE book_id = book_id; -- No-op if already exists


-- Remove tag from book (DELETE)
DELETE FROM book_tags
WHERE book_id = ? AND tag_id = (SELECT tag_id FROM tags WHERE name = ?);

-- Get all tags for a book (GET)
SELECT t.tag_id, t.name
FROM tags t
JOIN book_tags bt ON t.tag_id = bt.tag_id
WHERE bt.book_id = ?;

-- Get all books with a specific tag (GET)
SELECT b.*
FROM books b
JOIN book_tags bt ON b.book_id = bt.book_id
JOIN tags t ON bt.tag_id = t.tag_id
WHERE t.name = ?;

-- Get popular tags (GET)
SELECT t.name, COUNT(bt.book_id) as book_count
FROM tags t
JOIN book_tags bt ON t.tag_id = bt.tag_id
GROUP BY t.tag_id, t.name
ORDER BY book_count DESC
LIMIT 20;

-- ADDITIONAL USEFUL QUERIES

-- Get reading progress statistics for a user
SELECT 
    COUNT(*) as total_books,
    SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_books,
    SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress_books,
    SUM(CASE WHEN status = 'not_started' THEN 1 ELSE 0 END) as not_started_books,
    ROUND(AVG(CASE WHEN status = 'completed' THEN DATEDIFF(finish_date, start_date) END), 1) as avg_days_to_complete
FROM reading_progress
WHERE user_id = ?;

-- Get reading goal progress
SELECT 
    rg.year, 
    rg.target_books, 
    COUNT(CASE WHEN rp.status = 'completed' AND YEAR(rp.finish_date) = rg.year THEN 1 END) as books_completed,
    ROUND((COUNT(CASE WHEN rp.status = 'completed' AND YEAR(rp.finish_date) = rg.year THEN 1 END) / rg.target_books) * 100, 1) as completion_percentage
FROM reading_goals rg
LEFT JOIN reading_progress rp ON rg.user_id = rp.user_id
WHERE rg.user_id = ? AND rg.year = ?
GROUP BY rg.year, rg.target_books;

-- Get user's current reading list (books in progress)
SELECT b.*, rp.current_page, rp.start_date
FROM books b
JOIN reading_progress rp ON b.book_id = rp.book_id
WHERE rp.user_id = ? AND rp.status = 'in_progress'
ORDER BY rp.start_date DESC;