import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useContext(CartContext);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Prepare order items
      const items = cart.map(item => ({
        product: item.product._id,
        name: item.product.name,
        price: item.product.price,
        size: item.size,
        quantity: item.quantity
      }));

      const res = await axios.post(
        '/api/orders',
        { items, shippingAddress },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      clearCart();
      navigate(`/order-success/${res.data.order._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div style={styles.container}>
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate('/')} style={styles.button}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Checkout</h1>

      <div style={styles.checkoutContainer}>
        <div style={styles.formSection}>
          <h2>Shipping Address</h2>
          
          {error && <div style={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Address:</label>
              <input
                type="text"
                name="address"
                value={shippingAddress.address}
                onChange={handleChange}
                required
                style={styles.input}
                placeholder="Street address"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>City:</label>
              <input
                type="text"
                name="city"
                value={shippingAddress.city}
                onChange={handleChange}
                required
                style={styles.input}
                placeholder="City"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Postal Code:</label>
              <input
                type="text"
                name="postalCode"
                value={shippingAddress.postalCode}
                onChange={handleChange}
                required
                style={styles.input}
                placeholder="Postal code"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Country:</label>
              <input
                type="text"
                name="country"
                value={shippingAddress.country}
                onChange={handleChange}
                required
                style={styles.input}
                placeholder="Country"
              />
            </div>

            <button type="submit" disabled={loading} style={styles.submitButton}>
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>

        <div style={styles.orderSummary}>
          <h2>Order Summary</h2>
          
          <div style={styles.orderItems}>
            {cart.map((item) => (
              <div key={item._id} style={styles.orderItem}>
                <div>
                  <p><strong>{item.product.name}</strong></p>
                  <p>Size: {item.size} | Qty: {item.quantity}</p>
                </div>
                <p style={styles.itemPrice}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <hr style={styles.divider} />

          <div style={styles.summaryRow}>
            <span>Subtotal:</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Shipping:</span>
            <span>FREE</span>
          </div>
          <div style={styles.summaryRow}>
            <strong>Total:</strong>
            <strong style={styles.total}>${getCartTotal().toFixed(2)}</strong>
          </div>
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
  checkoutContainer: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr',
    gap: '2rem'
  },
  formSection: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '2rem',
    backgroundColor: '#f9f9f9'
  },
  formGroup: {
    marginBottom: '1.5rem'
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 'bold'
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  submitButton: {
    width: '100%',
    padding: '1rem',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1.1rem',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  orderSummary: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '2rem',
    height: 'fit-content',
    position: 'sticky',
    top: '2rem'
  },
  orderItems: {
    marginBottom: '1rem'
  },
  orderItem: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid #eee'
  },
  itemPrice: {
    fontWeight: 'bold'
  },
  divider: {
    margin: '1rem 0'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.5rem',
    fontSize: '1.1rem'
  },
  total: {
    fontSize: '1.5rem',
    color: '#27ae60'
  },
  error: {
    padding: '1rem',
    backgroundColor: '#f8d7da',
    color: '#721c24',
    borderRadius: '4px',
    marginBottom: '1rem'
  },
  button: {
    padding: '1rem 2rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default Checkout;