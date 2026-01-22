import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './redux/CartSlice';

const ProductList = () => {
  const dispatch = useDispatch();

  const [products] = useState([
    {
      id: 1,
      name: 'Monstera Deliciosa',
      price: 45.99,
      emoji: '🪴',
      description: 'A stunning tropical plant with large, glossy leaves.',
    },
    {
      id: 2,
      name: 'Pothos Plant',
      price: 25.99,
      emoji: '🌿',
      description: 'Easy-to-care climbing vine perfect for any room.',
    },
    {
      id: 3,
      name: 'Snake Plant',
      price: 35.99,
      emoji: '🌱',
      description: 'Low maintenance plant that purifies the air.',
    },
    {
      id: 4,
      name: 'Spider Plant',
      price: 22.99,
      emoji: '🕷️',
      description: 'Hanging plant with beautiful cascading leaves.',
    },
    {
      id: 5,
      name: 'Fiddle Leaf Fig',
      price: 65.99,
      emoji: '🍃',
      description: 'Statement plant with large, dramatic leaves.',
    },
    {
      id: 6,
      name: 'Peace Lily',
      price: 32.99,
      emoji: '🌸',
      description: 'Elegant flowering plant that tolerates low light.',
    },
    {
      id: 7,
      name: 'Succulents Mix',
      price: 19.99,
      emoji: '🌵',
      description: 'Colorful collection of small succulents.',
    },
    {
      id: 8,
      name: 'Bamboo Plant',
      price: 42.99,
      emoji: '🎋',
      description: 'Lucky bamboo arrangement for feng shui.',
    },
  ]);

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="product-list">
      <h2>Our Products</h2>
      <p style={{ color: '#7f8c8d', marginBottom: '1rem' }}>
        Discover our beautiful collection of plants and gardening products
      </p>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">{product.emoji}</div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">${product.price}</p>
              <p className="product-description">{product.description}</p>
              <button
                className="btn"
                onClick={() => handleAddToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
