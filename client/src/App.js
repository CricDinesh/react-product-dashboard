import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import AddProductForm from './components/AddProductForm';
import './App.css';

// ⬇⬇ Lazy loading with artificial 1.5s delay (visible loading screen)
const ProductDetail = lazy(() =>
  new Promise(resolve =>
    setTimeout(() => resolve(import('./components/ProductDetail')), 1500)
  )
);

function App() {
  return (
    <Router>
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-light bg-white mb-4 rounded shadow-sm">
          <div className="container-fluid">
            <Link to="/" className="navbar-brand">Product Dashboard</Link>
            <div>
              <Link to="/" className="btn btn-link">Products</Link>
              <Link to="/add" className="btn btn-primary ms-2">Add Product</Link>
            </div>
          </div>
        </nav>

        <Suspense fallback={<div>Loading page...</div>}>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/add" element={<AddProductForm />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
