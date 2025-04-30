import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import SearchPage from './Pages/Search/search-page'
import SearchResultsPage from './Pages/SearchResults/search-results'
import HomePage from "./Pages/HomePage/home-page";
import BaseLayout from "./Context/BaseLayout";
import { LogIn } from "lucide-react";
import SignUp from "./Pages/Login/Sign-Up";


function App() {
  return (
    <Router>

      <Routes>
        <Route element={<BaseLayout />}>
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/LogIn" element={<LogIn />} />
      <Route path="/" element={<HomePage />} />
        <Route path="/Search" element={<SearchPage />} />
        <Route path="/search-results" element={<SearchResultsPage />} />
      
        </Route>
      </Routes>
    </Router>
  );
}

export default App;