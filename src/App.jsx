import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import PerfumeCards from './components/PerfumeCards';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';


function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/perfumes" element={<PerfumeCards />} />
          <Route path="/order" element={<OrderForm />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
