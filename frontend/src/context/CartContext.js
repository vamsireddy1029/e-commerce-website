import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [guestCart, setGuestCart] = useState([]);
  const { user, token } = useContext(AuthContext);

  // Load guest cart from localStorage
  useEffect(() => {
    const savedGuestCart = localStorage.getItem('guestCart');
    if (savedGuestCart) {
      setGuestCart(JSON.parse(savedGuestCart));
    }
  }, []);

  // Save guest cart to localStorage
  useEffect(() => {
    localStorage.setItem('guestCart', JSON.stringify(guestCart));
  }, [guestCart]);

  // Load user cart when logged in
  useEffect(() => {
    if (user && token) {
      loadCart();
    }
  }, [user, token]);

  const loadCart = async () => {
    try {
      const res = await axios.get('/api/cart', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCart(res.data.cart);
    } catch (error) {
      console.error('Error loading cart:', error);
    }
  };

  const addToCart = async (product, size, quantity = 1) => {
    if (user && token) {
      // Logged in user
      try {
        const res = await axios.post(
          '/api/cart',
          { productId: product._id, size, quantity },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCart(res.data.cart);
        return { success: true };
      } catch (error) {
        return {
          success: false,
          message: error.response?.data?.message || 'Failed to add to cart'
        };
      }
    } else {
      // Guest user
      const existingItemIndex = guestCart.findIndex(
        item => item.product._id === product._id && item.size === size
      );

      if (existingItemIndex > -1) {
        const newCart = [...guestCart];
        newCart[existingItemIndex].quantity += quantity;
        setGuestCart(newCart);
      } else {
        setGuestCart([...guestCart, { product, size, quantity }]);
      }
      return { success: true };
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    if (user && token) {
      try {
        const res = await axios.put(
          `/api/cart/${itemId}`,
          { quantity },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCart(res.data.cart);
      } catch (error) {
        console.error('Error updating cart:', error);
      }
    } else {
      const newCart = guestCart.map(item =>
        item.product._id === itemId ? { ...item, quantity } : item
      );
      setGuestCart(newCart);
    }
  };

  const removeFromCart = async (itemId) => {
    if (user && token) {
      try {
        const res = await axios.delete(`/api/cart/${itemId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCart(res.data.cart);
      } catch (error) {
        console.error('Error removing from cart:', error);
      }
    } else {
      setGuestCart(guestCart.filter(item => item.product._id !== itemId));
    }
  };

  const clearCart = () => {
    if (user && token) {
      axios.delete('/api/cart', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCart([]);
    } else {
      setGuestCart([]);
    }
  };

  const getCartTotal = () => {
    const items = user ? cart : guestCart;
    return items.reduce((total, item) => {
      const price = item.product?.price || 0;
      return total + price * item.quantity;
    }, 0);
  };

  const getCartCount = () => {
    const items = user ? cart : guestCart;
    return items.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart: user ? cart : guestCart,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearCart,
        getCartTotal,
        getCartCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};