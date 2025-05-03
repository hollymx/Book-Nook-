//load .env files
require('dotenv').config();

//import routes
const express = require("express");
const cors = require("cors");
const authMiddleware = require("./middleware/auth");
const bookRoutes = require("./routes/BookManagement");
const authRoutes = require('./routes/Authentication');
const userRoutes = require('./routes/UserManagement');
const readingProgressRouter = require('./routes/ReadingProgress');
const reviewsRouter = require('./routes/Reviews&Ratings');
const socialsRouter = require('./routes/socials');
const tagsRouter = require('./routes/tags'); 
const tbrRouter = require('./routes/TBR');



const app = express();
const PORT = process.env.PORT || 5000;

//middleware
app.use(cors());
app.use(express.json());


//routes
app.use('/auth', authRoutes);
app.use('/user', authMiddleware, userRoutes);
app.use('/books', authMiddleware, bookRoutes);
app.use('/reading-progress',authMiddleware, readingProgressRouter);
app.use('/reviews', authMiddleware,reviewsRouter);
app.use('/social', authMiddleware, socialsRouter);
app.use('/tags', authMiddleware, tagsRouter); 
app.use('/tbr', authMiddleware, tbrRouter);


//assign the port
app.listen(PORT, () => {
  console.log(`The BookNook Server is running on port ${PORT}`);
});

