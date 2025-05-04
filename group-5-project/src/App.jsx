import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import SearchPage from './Pages/Search/search-page'
import SearchResultsPage from './Pages/SearchResults/search-results'
import HomePage from './Pages/HomePage/home-page';
import BaseLayout from './Context/BaseLayout';
import LogIn from './Pages/Login/log-in';
import SignUp from './Pages/Login/Sign-Up';
//import BookInfo from "./Pages/BookInfo/book-info";
import Trending from "./Pages/BookInfo/TrendingBookInfo";
import TBRPage from "./Pages/TBR/tbr";

import UserProfile from "./Pages/UserProfile/profile";
import BookInfoPage from "./Pages/BookInfo/book-info";




function App() {
  return (
    <Router>

      <Routes>
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/logIn" element={<LogIn />} />
      <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/search-results" element={<SearchResultsPage />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/Trending" element={<Trending />} />

        <Route element={<BaseLayout />}>
        <Route path="/book-info" element={<BookInfoPage />} />
        <Route path="/tbr" element={<TBRPage />} />
        </Route>
      </Routes>
    </Router>
  );
}


export default App;

// <Route element={<BaseLayout />}>

