# 📚 Group 5 Full-Stack Project – Reading & Book Tracker

BookNook is a personalised reading and book tracker, designed to help you find new books, monitor your reading progress, and meet your reading goals. This API will help you sign up, login, add books to your To Be Read list (TBR), add reviews, and update your reading progress.
You will need to have downloaded MySQL, Node.js and Postman for testing.

First, clone the repository and run the SQL file. 

For the Front End, this was made using React. React was installed using the following command:

- We created a new folder called Group-5-Project. We then navigated to this folder and in the terminal, we wrote: npx create-react-app group-5-project. We then organised our project structure, by having a clearly defined folder structure. The backend work including testing, SQL database is located in the back end folder. The front end portion of the app is located in the src folder. We have used index.jsx for global purposes includes developing a custom theme to ensure a cohesive design throughout the app. The App.jsx is where our app routes are located in order for users to navigate across the user interface. The SRC is made up of several sub folders. 

Back End Folder Structure: 
- Database: Contains the SQL database
- Middleware: Contains the auth.js file
- Routes: A collection of backend routes focusing on different route topics.
- Tests: Denotes the tests that were undertaken to test the basic functionality of the app. 
- We also have a file which contains each team member' name and their hobbies & a connection.js file to connect to the SQL database and a server.js file. 

Front End Folder Structure:
- Assets: Images used when developing components
- Components: A collection of our components and their associated CSS files
- Context: A Base Layout file to help render and stylise pages.
- Miscellaneous: This contains the original files that came with react when we used create-react-app.
- Pages: A folder consisting of subfolders containing the pages for the app.
- styles: A folder which contains a global CSS file, which was then later swapped for MUIs' custom theme. 
- Utils: Additional files to aid in the front end development. This contains a library array of books that render on the homepage, and on the profile page to display a user's currently reading books. A file which contains the notifications page that can be navigated by clicking on the navigation button on the bottom navigation bar. 
- App.jsx : The paths and routes to navigate the UI front end of the app.
- Index.jsx: A file which wraps the entire app and renders MUI's custom theme and the react-dom/client to initialise the app's root element. 
- Main.jsx: This was originally where the global CSS file was imported to. 


During the creation process of our app project, we used a combination of external APIs such as Google Fonts and Google books. We also used MUI components to assist with our work. The Google Fonts has been imported into the index.html file and then used in the global custom theme.js file in the components folder.

In order to run the app, please ensure you have the following modules and dependencies installed:
- npm install react-chartjs-2
- npm install lucide-react
- npm install @mui/icons-material
- npm install react-router-dom
- npm install @mui/material @emotion/react @emotion/styled
- npm install bcrypt
- npm install react-dom


Backend Setup
Start by cloning the repository to your local machine:
git clone https://github.com/laura-ashli7/CFG-Group-5-Project.git
Install any dependencies:
npm install
Install Node Packages
- npm install express mysql2 dotenv cors react-chartjs-2 chart.js
- This will install all the required packages in package.json
- Express for routing
- MySql2 for database connection
- Dotenv to load environment variables
- CORS for cross-origin requests
Set up the database:
Create a MySQL database named booknook.
Run the schema SQL script
Ensure .env credentials match the local DB.
Start the server:
npm start


Use npm install to ensure you have the following packages installed:
express mysql2 dotenv cors jsonwebtoken bcryptjs

Create a .env file. It should like something like this:
db_host=localhost
db_user=your user
db_password=your password
db_name=booknook_db
jwt_key=your_jwt_secret_key
Then, run the server with node server.js

API endpoints

| Method | Endpoint                      | Description                      |
|--------|-------------------------------|----------------------------------|
| POST   | `/register`                   | Registers a new user             |
| POST   | `/login`                      | Logs in an existing user         |
| POST   | `/reset-password`             | Resets the password              |
| POST   | `/logout`                     | Logs the user out                |
| GET    | `/books`                      | Gets all the books               |
| GET    | `/books/:id`                  | Gets book by ID                  |
| PUT    | `/books/:bookId/status`       | Updates book reading status      |
| PUT    | `/books/:bookId/progress`     | Update book progress             |
| POST   | `/books/:bookId/log`          | Logs a new reading session       |
| GET    | `/books/:bookId/logs`         | Gets reading logs for a book     |
| GET    | `/stats`                      | Gets reading statistics          |
| POST   | `/reviews`                    | Creates a review                 |
| PUT    | `/reviews/:reviewId`          | Updates a review                 |
| GET    | `/reviews/book/:bookId`       | Get reviews for a specific book  |
| POST   | `/tbr`                        | Adds a book to the TBR list      |
| DELETE | `/tbr/:bookId`                | Removes book from TBR list       |
| GET    | `/tbr`                        | Gets a user’s TBR list           |
| POST   | `/follow`                     | Follows a user                   |
| DELETE | `/unfollow/:id`               | Unfollows a user                 |
| GET    | `/social`                     | Gets followed users’ activity    |
| POST   | `/tag`                        | Creates a new tag                |
| GET    | `/tag/:tag`                   | Gets books by tag                |


Run the API by refreshing and running npm start in your terminal. Use Postman to test the endpoints.




## 💡 Concept

A reading and book tracker web application that provides **insightful recommendations** based on your personal reading data. Users can:

- Set reading goals
- Join reading challenges
- Track progress over time
- Enjoy a literature-focused social media platform
- Discover books via reviews, synopses, and personalised suggestions

## 🎯 Target Audience

- Avid readers and bookworms who love tracking their reading
- Casual readers looking for tailored recommendations
- Anyone browsing for book reviews and summaries
- Book club members needing interactive tools
- Schools/parents tracking children’s reading progress

## 🛠️ Tools & Technologies

- **Frontend**: React.js
- **Backend**: Node.js
- **Database**: MySQL (SQL)
- **Design Tools**: Figma / Canva
- **Communication**: Slack, Zoom
- **Collaboration**: GitHub

## 👥 Team Roles

| Area       | Team Members         |
|------------|----------------------|
| Frontend   | Laura, Chloe         |
| Backend    | Tasmina, Nicole      |
| Database   | Amy, Holly           |

> Everyone is welcome to contribute across all areas to develop full-stack confidence.

## ⏳ Workflow

- Work will primarily take place in the evenings and weekends.
- Team members are encouraged to support one another and stay flexible.
- Regular updates will be communicated via Slack and commits tracked via GitHub.

---

## ✨ Main Features

### 👤 User Profiles
- Create accounts, sign in/out
- Custom bio and photo
- Set personal reading goals and favourite genres

### 📚 Book Tracking
- TBR, Current Read, and Read shelves
- Add/edit reading dates
- Custom shelves
- Track progress (page/percent)
- Optional reading streak counter
- Add notes to segments

### 🔍 Recommendations
- Search with filters
- Personalised recs based on reading history
- Explore discussion boards and book clubs

### ⭐ Reviews
- Ratings (traditional or unique styles)
- Spoiler tags
- Likes/comments on reviews
- Friend visibility, updates, and buddy reads

### 📊 Reading Goals & Analytics
- Annual and monthly goals
- Monthly TBR vs. actual reading
- Year-end wrap-up
- Genre, page, time averages, streaks

### 🛠️ Additional Functionality
- ISBN support & edition selection
- API integration (e.g., Open Library or Google Books)
- Wishlist and affiliate links

---

## 🔒 Technical Considerations

- **Tech Stack**: React, Node.js, MySQL
- **Scalability**: Designed with future growth in mind
- **Data Privacy**: GDPR compliance, encrypted data storage
- **API Scraping**: Under consideration for richer data

## 🚀 Unique Features
- Gamified reading (badges, milestones, streaks)
- Aesthetic mood boards for favourite books
- Private reading journals per user

## ✅ Project Task Board

### Front End
- [ ] Design UI: fonts, colour palette, sizing
- [ ] Responsive layout
- [ ] Filtering tools (dropdowns, checkboxes, sliders)
- [ ] Book cards/grid display
- [ ] Reviews section
- [ ] Auth UI: login/signup
- [ ] Mobile and accessibility optimisation

### Back End
- [ ] RESTful API development
- [ ] Auth logic (register/login)
- [ ] Backend filtering logic
- [ ] Frontend/backend API integration
- [ ] Review/rating submission endpoints
- [ ] Error handling and security

### SQL
- [ ] Schema design for users, books, reviews, filters
- [ ] Efficient filtering queries
- [ ] Indexing for performance
- [ ] Backup and security setup

---

## 📅 Timeline

| Task                | Status |
|---------------------|--------|
| Team setup          | ✅     |
| Repo created        | ✅     |
| Feature planning    | ✅     |
| Member intros       | ✅     |
| Frontend dev start  | ✅     |  
| Backend dev start   | ✅     |
| Database schema     | ✅     |

---


