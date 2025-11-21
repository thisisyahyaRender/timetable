import './Global.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import HomePage from './pages/HomePage.js';
import DocumentationPage from './pages/DocumentationPage.js';
import ErrorPage from './pages/ErrorPage.js';


function App() {
  // Apply dark class to <html> element
  return (
    <div className="min-h-screen bg-secondary dark:bg-secondary-dark text-gray-900 dark:text-white transition-colors duration-300">


      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
<Route path = "/documentation" element={<DocumentationPage/>} />
          <Route path="/error" element={<ErrorPage />} />


        </Routes>
      </Router>
    </div>
  );
}

export default App;
