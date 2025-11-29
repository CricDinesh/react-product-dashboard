import React, { Component } from 'react';
import ProductCard from './ProductCard';
import { ProductContext } from '../context/ProductContext';

class ProductList extends Component {
  static contextType = ProductContext;

  componentDidMount() {
    // context's fetch already runs in provider; optionally refetch
    // this.context.fetchProducts();
  }

  render() {
    const { products, loadingList, error } = this.context;

    return (
      <div>
        <div className="d-flex justify-content-between align-items-center page-header">
          <h2>Product Catalog</h2>
          <small className="text-muted">Total: {products.length}</small>
        </div>

        {loadingList && <div>Loading products...</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="row g-3">
          {products.map(prod => (
            <div key={prod.id} className="col-sm-6 col-md-4 col-lg-3">
              <ProductCard product={prod} />
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default ProductList;
