import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <h6 className="card-subtitle mb-2 text-muted">
          {product.category} • ₹{Number(product.price).toFixed(2)}
        </h6>
        <p className="card-text flex-grow-1">
          {product.description?.slice(0, 100) || 'No description'}
        </p>
        <div className="mt-2 text-end">
          <Link to={`/products/${product.id}`} className="btn btn-primary btn-sm">
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
