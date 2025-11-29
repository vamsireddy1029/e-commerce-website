import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Cart = () => {
  const { cart, updateCartItem, removeFromCart, getCartTotal } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState({});

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    setQuantities({ ...quantities, [itemId]: newQuantity });
    updateCartItem(itemId, newQuantity);
  };

  const handleRemove = (itemId) => {
    removeFromCart(itemId);
  };

  const handleCheckout = () => {
    if (!user) {
      alert('Please login to checkout');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div style={styles.container}>
        <h2>Your Cart is Empty</h2>
        <button onClick={() => navigate('/')} style={styles.button}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Shopping Cart</h1>

      <div style={styles.cartContainer}>
        <div style={styles.itemsList}>
          {cart.map((item) => (
            <div key={item._id || item.product._id} style={styles.cartItem}>
              <img
                src={item.product?.imageUrl}
                alt={item.product?.name}
                style={styles.image}
              />
              
              <div style={styles.itemDetails}>
                <h3>{item.product?.name}</h3>
                <p>Size: {item.size}</p>
                <p style={styles.price}>${item.product?.price?.toFixed(2)}</p>
              </div>

              <div style={styles.quantityControl}>
                <label>Quantity:</label>
                <input
                  type="number"
                  min="1"
                  value={quantities[item._id] || item.quantity}
                  onChange={(e) => handleQuantityChange(item._id, parseInt(e.target.value))}
                  style={styles.quantityInput}
                />
              </div>

              <div style={styles.itemTotal}>
                <p style={styles.totalPrice}>
                  ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                </p>
                <button
                  onClick={() => handleRemove(item._id)}
                  style={styles.removeButton}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.summary}>
          <h2>Order Summary</h2>
          <div style={styles.summaryRow}>
            <span>Subtotal:</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Shipping:</span>
            <span>FREE</span>
          </div>
          <hr />
          <div style={styles.summaryRow}>
            <strong>Total:</strong>
            <strong style={styles.totalAmount}>${getCartTotal().toFixed(2)}</strong>
          </div>
          
          <button onClick={handleCheckout} style={styles.checkoutButton}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  },
  title: {
    marginBottom: '2rem'
  },
  cartContainer: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '2rem'
  },
  itemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  cartItem: {
    display: 'grid',
    gridTemplateColumns: '150px 1fr auto auto',
    gap: '1rem',
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    alignItems: 'center'
  },
  image: {
    width: '150px',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '4px'
  },
  itemDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  price: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  quantityControl: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  quantityInput: {
    width: '80px',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px'
  },
  itemTotal: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    alignItems: 'flex-end'
  },
  totalPrice: {
    fontSize: '1.3rem',
    fontWeight: 'bold'
  },
  removeButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  summary: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '2rem',
    height: 'fit-content',
    position: 'sticky',
    top: '2rem'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem',
    fontSize: '1.1rem'
  },
  totalAmount: {
    fontSize: '1.5rem',
    color: '#27ae60'
  },
  checkoutButton: {
    width: '100%',
    padding: '1rem',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1.1rem',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '1rem'
  },
  button: {
    padding: '1rem 2rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem'
  }
};

export default Cart;