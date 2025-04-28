import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import SearchPage from './Pages/Search/search-page'
import SearchResultsPage from './Pages/SearchResults/search-results'


function App() {
  return (
    <Router>

      <Routes>
      <Route path="/Home" element={<HomePage />} />
        <Route path="/" element={<SearchPage />} />
        <Route path="/search-results" element={<SearchResultsPage />} />
      </Routes>
    </Router>
  );
}

export default App