import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import SearchPage from './Pages/Search/search-page'
import SearchResultsPage from './Pages/SearchResults/search-results'
import HomePage from "./Pages/HomePage/home-page";


function App() {
  return (
    <Router>

      <Routes>
      <Route path="/" element={<HomePage />} />
        <Route path="/Search" element={<SearchPage />} />
        <Route path="/search-results" element={<SearchResultsPage />} />
      </Routes>
    </Router>
  );
}

export default App;