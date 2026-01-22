import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import CartItem from './CartItem';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h2>Welcome to Paradise Nursery</h2>
        <p>Discover the beauty of nature with our exclusive collection of plants</p>
        <button className="get-started-btn" onClick={() => navigate('/products')}>
          Get Started
        </button>
      </div>
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState('/');

  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <h1>🌿 Paradise Nursery</h1>
          <p>Your one-stop shop for beautiful plants</p>
        </header>

        <nav className="navbar">
          <ul>
            <li><a href="/" onClick={() => setCurrentPage('/')}>Home</a></li>
            <li><a href="/products" onClick={() => setCurrentPage('/products')}>Products</a></li>
            <li><a href="/about" onClick={() => setCurrentPage('/about')}>About Us</a></li>
            <li><a href="/cart" onClick={() => setCurrentPage('/cart')}>Cart</a></li>
          </ul>
        </nav>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/cart" element={<CartItem />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>&copy; 2024 Paradise Nursery. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
