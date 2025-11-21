import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../store/productSlice';
import  useAuth  from '../hooks/useAuth';

const Store = () => {
  const dispatch = useDispatch();
  const { userAuth } = useAuth();
  const products = useSelector((state) => state.products);
  const [error, setError] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    const fetchProductsFromAPI = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products?limit=20');
        const data = await response.json();
        dispatch(addProduct(data));
      } catch (error) {
        setError(error.message);
      }
    };

    if (userAuth.role === 'manager') {
      fetchProductsFromAPI();
    }
  }, [dispatch, userAuth]);

  const renderProduct = (product) => {
    return (
      <div key={product.id} className="product-card">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <p>{product.price}</p>
        {userAuth.role === 'manager' && (
          <button onClick={() => handleDelete(product.id)}>Eliminar</button>
        )}
        <button onClick={() => handleAddToCart(product)}>Agregar al Carrito</button>
      </div>
    );
  };

  const handleAddToCart = (product) => {

  };

  const handleDelete = (productId) => {

  };

  return (
    <div>
      <h1>Store</h1>
      {error && <p>Error: {error}</p>}
      <div className="product-list">
        {products.map((product) => renderProduct(product))}
      </div>
    </div>
  );
};

export default Store;