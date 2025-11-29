import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const OrderSuccess = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`/api/orders/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrder(res.data.order);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading order details...</div>;
  }

  if (!order) {
    return <div style={styles.loading}>Order not found</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.successBox}>
        <div style={styles.checkmark}>✓</div>
        <h1 style={styles.title}>Order Placed Successfully!</h1>
        <p style={styles.subtitle}>
          Thank you for your purchase. A confirmation email has been sent to your email address.
        </p>

        <div style={styles.orderInfo}>
          <h2>Order Details</h2>
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Order Date:</strong> {new Date(order.orderDate).toLocaleDateString()}</p>
          <p><strong>Status:</strong> {order.status}</p>
        </div>

        <div style={styles.itemsSection}>
          <h3>Items Ordered:</h3>
          {order.items.map((item, index) => (
            <div key={index} style={styles.item}>
              <div>
                <p><strong>{item.name}</strong></p>
                <p>Size: {item.size} | Quantity: {item.quantity}</p>
              </div>
              <p style={styles.itemPrice}>
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div style={styles.totalSection}>
          <h3>Total: ${order.totalPrice.toFixed(2)}</h3>
        </div>

        <div style={styles.buttons}>
          <button onClick={() => navigate('/orders')} style={styles.button}>
            View All Orders
          </button>
          <button onClick={() => navigate('/')} style={styles.buttonSecondary}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '4rem auto',
    padding: '2rem'
  },
  loading: {
    textAlign: 'center',
    padding: '4rem',
    fontSize: '1.2rem'
  },
  successBox: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '3rem',
    backgroundColor: '#f9f9f9',
    textAlign: 'center'
  },
  checkmark: {
    fontSize: '4rem',
    color: '#27ae60',
    marginBottom: '1rem'
  },
  title: {
    color: '#27ae60',
    marginBottom: '1rem'
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#666',
    marginBottom: '2rem'
  },
  orderInfo: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '2rem',
    textAlign: 'left'
  },
  itemsSection: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '1rem',
    textAlign: 'left'
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem 0',
    borderBottom: '1px solid #eee'
  },
  itemPrice: {
    fontWeight: 'bold'
  },
  totalSection: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '2rem'
  },
  buttons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center'
  },
  button: {
    padding: '1rem 2rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem'
  },
  buttonSecondary: {
    padding: '1rem 2rem',
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem'
  }
};

export default OrderSuccess;