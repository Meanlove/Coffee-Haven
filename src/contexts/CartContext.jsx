import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Cart Context
const CartContext = createContext();

// Cart Provider Component
export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart);
        setItems(cartItems);
        updateCartTotals(cartItems);
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        setItems([]);
      }
    }
  }, []);

  // Update cart totals
  const updateCartTotals = (cartItems) => {
    const count = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const totalAmount = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
    
    setItemCount(count);
    setTotal(totalAmount);
  };

  // Add to cart
  const addToCart = (item) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(cartItem => cartItem.id === item.id);
      let updatedItems;

      if (existingItem) {
        updatedItems = prevItems.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
            : cartItem
        );
      } else {
        updatedItems = [...prevItems, { ...item, quantity: 1 }];
      }

      // Save to localStorage
      localStorage.setItem('cart', JSON.stringify(updatedItems));
      updateCartTotals(updatedItems);
      
      // Trigger cart update event
      window.dispatchEvent(new Event('cartUpdated'));
      
      return updatedItems;
    });
  };

  // Update quantity
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }

    setItems(prevItems => {
      const updatedItems = prevItems.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      ).filter(item => item.quantity > 0);

      // Save to localStorage
      localStorage.setItem('cart', JSON.stringify(updatedItems));
      updateCartTotals(updatedItems);
      
      // Trigger cart update event
      window.dispatchEvent(new Event('cartUpdated'));
      
      return updatedItems;
    });
  };

  // Remove from cart
  const removeFromCart = (itemId) => {
    setItems(prevItems => {
      const updatedItems = prevItems.filter(item => item.id !== itemId);

      // Save to localStorage
      localStorage.setItem('cart', JSON.stringify(updatedItems));
      updateCartTotals(updatedItems);
      
      // Trigger cart update event
      window.dispatchEvent(new Event('cartUpdated'));
      
      return updatedItems;
    });
  };

  // Clear cart
  const clearCart = () => {
    setItems([]);
    setTotal(0);
    setItemCount(0);
    
    // Remove from localStorage
    localStorage.removeItem('cart');
    
    // Trigger cart update event
    window.dispatchEvent(new Event('cartUpdated'));
  };

  // Cart context value
  const cartValue = {
    items,
    total,
    itemCount,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart
  };

  return (
    <CartContext.Provider value={cartValue}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;