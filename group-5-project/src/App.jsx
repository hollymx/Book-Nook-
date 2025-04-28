import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import SearchPage from './Pages/Search/search-page'
import SearchResultsPage from './Pages/SearchResults/search-results'
import BookInfoPage from "./Pages/BookInfo/book-info";


function App() {
  return (
    <Router>

      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/search-results" element={<SearchResultsPage />} />
        <Route path="/book-info" element={<BookInfoPage />} />
      </Routes>
    </Router>
  );
}

export default App