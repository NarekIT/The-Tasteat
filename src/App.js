import './App.css';
import Home from '../src/Pages/Home/Home';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/About Us' element={<Home />} />
          <Route path='/Our Menu' element={<Home />} />
          <Route path='/Pages' element={<Home />} />
          <Route path='/Blog' element={<Home />} />
          <Route path='/Contact Us' element={<Home />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
