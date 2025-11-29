import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('/api/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data.orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading orders...</div>;
  }

  if (orders.length === 0) {
    return (
      <div style={styles.container}>
        <h2>No Orders Yet</h2>
        <p>You haven't placed any orders yet.</p>
        <button onClick={() => navigate('/')} style={styles.button}>
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Orders</h1>

      <div style={styles.ordersList}>
        {orders.map((order) => (
          <div key={order._id} style={styles.orderCard}>
            <div style={styles.orderHeader}>
              <div>
                <h3>Order #{order._id.substring(0, 8)}</h3>
                <p style={styles.orderDate}>
                  {new Date(order.orderDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <span style={styles.status}>{order.status}</span>
                <p style={styles.total}>${order.totalPrice.toFixed(2)}</p>
              </div>
            </div>

            <div style={styles.orderItems}>
              {order.items.map((item, index) => (
                <div key={index} style={styles.orderItem}>
                  {
                  item.product && (
<>
<img
                     src={item.product.imageUrl}
                     alt={item.name}
                     style={styles.itemImage}
                   />
<div style={styles.itemDetails}>
<p><strong>{item.name}</strong></p>
<p>Size: {item.size} | Qty: {item.quantity}</p>
<p style={styles.itemPrice}>
${(item.price * item.quantity).toFixed(2)}
</p>
</div>
</>
)}
</div>
))}
</div>
        <button
          onClick={() => navigate(`/order-success/${order._id}`)}
          style={styles.viewButton}
        >
          View Details
        </button>
      </div>
    ))}
  </div>
</div>
);
};
const styles = {
container: {
maxWidth: '1000px',
margin: '0 auto',
padding: '2rem'
},
loading: {
textAlign: 'center',
padding: '4rem',
fontSize: '1.2rem'
},
title: {
marginBottom: '2rem'
},
ordersList: {
display: 'flex',
flexDirection: 'column',
gap: '2rem'
},
orderCard: {
border: '1px solid #ddd',
borderRadius: '8px',
padding: '1.5rem',
backgroundColor: '#f9f9f9'
},
orderHeader: {
display: 'flex',
justifyContent: 'space-between',
marginBottom: '1rem',
paddingBottom: '1rem',
borderBottom: '2px solid #ddd'
},
orderDate: {
color: '#666',
fontSize: '0.9rem'
},
status: {
display: 'inline-block',
padding: '0.25rem 0.75rem',
backgroundColor: '#3498db',
color: 'white',
borderRadius: '20px',
fontSize: '0.9rem'
},
total: {
fontSize: '1.5rem',
fontWeight: 'bold',
color: '#27ae60',
marginTop: '0.5rem'
},
orderItems: {
display: 'flex',
flexDirection: 'column',
gap: '1rem',
marginBottom: '1rem'
},
orderItem: {
display: 'flex',
gap: '1rem',
alignItems: 'center'
},
itemImage: {
width: '80px',
height: '80px',
objectFit: 'cover',
borderRadius: '4px'
},
itemDetails: {
flex: 1
},
itemPrice: {
fontWeight: 'bold',
color: '#2c3e50'
},
viewButton: {
padding: '0.75rem 1.5rem',
backgroundColor: '#3498db',
color: 'white',
border: 'none',
borderRadius: '4px',
cursor: 'pointer',
fontSize: '1rem'
},
button: {
padding: '1rem 2rem',
backgroundColor: '#3498db',
color: 'white',
border: 'none',
borderRadius: '4px',
cursor: 'pointer',
marginTop: '1rem'
}
};
export default Orders;