import './App.css';
import { useEffect } from 'react';
import About from './component/About';
import Home from './component/home';
import Menu from './component/menu';
import Nav from './component/nav';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
useEffect(() => {
  AOS.init();
}, []);
  return (
    <div className="App">
      <Router>
        <Nav />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
        </Routes>

      </Router>
    </div>
  );
}

export default App;
