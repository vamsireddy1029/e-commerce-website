import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div style={styles.card}>
      <img src={product.imageUrl} alt={product.name} style={styles.image} />
      <div style={styles.content}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.category}>{product.category}</p>
        <p style={styles.price}>${product.price.toFixed(2)}</p>
        <Link to={`/products/${product._id}`} style={styles.button}>
          View Details
        </Link>
      </div>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    overflow: 'hidden',
    transition: 'transform 0.2s',
    cursor: 'pointer'
  },
  image: {
    width: '100%',
    height: '300px',
    objectFit: 'cover'
  },
  content: {
    padding: '1rem'
  },
  name: {
    fontSize: '1.2rem',
    margin: '0.5rem 0'
  },
  category: {
    color: '#666',
    fontSize: '0.9rem'
  },
  price: {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    margin: '0.5rem 0'
  },
  button: {
    display: 'inline-block',
    backgroundColor: '#3498db',
    color: 'white',
    padding: '0.5rem 1rem',
    textDecoration: 'none',
    borderRadius: '4px',
    marginTop: '0.5rem'
  }
};

export default ProductCard;