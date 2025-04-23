import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>

      <Routes>
        <Route path="/search" element={<search-page />} />
      </Routes>
    </Router>
  );
}

export default App