//assign variables
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();
const PORT = 5000;
const authMiddleware = require('./middleware/auth');
const bookRoutes = require('./routes/bookRoutes');


app.use(cors());
app.use(express.json()); 
app.use('/books', authMiddleware, bookRoutes);

//assign the port
app.listen(PORT, () => {
    console.log(`The BookNook Server is running on port ${PORT}`)
});

//tells app to use json
app.use(express.json());


// create a mysql connection pool
const pool = mysql.createPool({
    host: process.env.db_host,
    user: process.env.db_user,
    password: process.env.db_password,
    database: process.env.db_name,
    
});


