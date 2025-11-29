import React, { createContext, useState, useEffect } from 'react';
import api from '../api';

export const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoadingList(true);
    try {
      const res = await api.get('/products');
      setProducts(res.data);
      setError(null);
    } catch (err) {
      setError('Could not load products');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async (product) => {
    // optimistic update handled by refetch after successful post
    try {
      const res = await api.post('/products', product);
      // append new product to local state
      setProducts(prev => [...prev, res.data]);
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: 'Could not add product' };
    }
  };

  return (
    <ProductContext.Provider value={{
      products,
      loadingList,
      error,
      fetchProducts,
      addProduct
    }}>
      {children}
    </ProductContext.Provider>
  );
}
