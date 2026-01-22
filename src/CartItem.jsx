import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './redux/CartSlice';

const CartItem = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleIncrement = (id) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      dispatch(updateQuantity({ id, quantity: item.quantity + 1 }));
    }
  };

  const handleDecrement = (id) => {
    const item = cartItems.find(item => item.id === id);
    if (item && item.quantity > 1) {
      dispatch(updateQuantity({ id, quantity: item.quantity - 1 }));
    } else if (item) {
      dispatch(removeItem(id));
    }
  };

  const calculateTotal = () => {
    return cartItems
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  };

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty. Start shopping to add items!</p>
        </div>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-details">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">${item.price}</div>
              </div>
              <div className="cart-actions">
                <button
                  className="btn"
                  style={{ width: '40px', padding: '0.5rem' }}
                  onClick={() => handleDecrement(item.id)}
                >
                  -
                </button>
                <span style={{ padding: '0.5rem 1rem', fontWeight: 'bold' }}>
                  {item.quantity}
                </span>
                <button
                  className="btn"
                  style={{ width: '40px', padding: '0.5rem' }}
                  onClick={() => handleIncrement(item.id)}
                >
                  +
                </button>
                <button
                  className="btn"
                  style={{
                    backgroundColor: '#e74c3c',
                    marginLeft: '0.5rem',
                    width: '80px',
                  }}
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="cart-total">
            Total: ${calculateTotal()}
          </div>
          <button
            className="btn"
            style={{ marginTop: '1rem', backgroundColor: '#3498db' }}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default CartItem;
