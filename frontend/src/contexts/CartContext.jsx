import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
      setCartCount(JSON.parse(savedCart).length);
    }
  }, []);

  const addToCart = (product, size) => {
    
    const cartItemId = `${product.id}-${size}`;
    const existingItemIndex = cart.findIndex(item => item.cartItemId === cartItemId);
    
    if (existingItemIndex >= 0) {
      const newCart = [...cart];
      newCart[existingItemIndex].quantity += 1;
      setCart(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
    } else {
      const newCart = [...cart, { ...product, size, quantity: 1, cartItemId }];
      setCart(newCart);
      setCartCount(newCart.length);
      localStorage.setItem('cart', JSON.stringify(newCart));
    }
  };

  const removeFromCart = (cartItemId) => {
    const newCart = cart.filter(item => item.cartItemId !== cartItemId);
    setCart(newCart);
    setCartCount(newCart.length);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const updateQuantity = (cartItemId, quantity) => {
    const newCart = cart.map(item => 
      item.cartItemId === cartItemId ? { ...item, quantity } : item
    );
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const clearCart = () => {
    setCart([]);
    setCartCount(0);
    localStorage.removeItem('cart');
  };

  return (
    <CartContext.Provider value={{ 
      cart, 
      cartCount, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}; 