import React, { createContext, useState } from 'react';

// Global state lives here, so no props need to be passed between screens.
export const AppContext = createContext();

export function AppProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [saving, setSaving] = useState(false);

  // Simulates a 1-second "saving" delay before the cart is updated.
  const addToCart = async (product) => {
    setSaving(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [...prev, { ...product, qty: 1 }];
      });
    } finally {
      setSaving(false);
    }
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider
      value={{ cart, saving, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </AppContext.Provider>
  );
}