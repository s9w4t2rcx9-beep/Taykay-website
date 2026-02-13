import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('tk_cart') || '[]'); }
    catch { return []; }
  });

  useEffect(() => { localStorage.setItem('tk_cart', JSON.stringify(items)); }, [items]);

  const addItem = (product) => {
    setItems(prev => {
      if (prev.find(i => i.id === product.id)) return prev;
      return [...prev, { ...product, quantity: 1 }];
    });
  };
  const removeItem = (id) => setItems(prev => prev.filter(i => i.id !== id));
  const clearCart = () => setItems([]);
  const isInCart = (id) => items.some(i => i.id === id);
  const total = items.reduce((sum, i) => sum + (i.price * (i.quantity || 1)), 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, isInCart, total, count: items.length }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
