import React, { createContext, useContext, useState, useCallback } from 'react';
import initialProducts from '../data/products';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [supportMessages, setSupportMessages] = useState([]);
  const [orders, setOrders] = useState([]);

  const addToCart = useCallback((product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }, []);

  const submitSupportMessage = useCallback((name, email, message) => {
    setSupportMessages(prev => [...prev, {
      id: Date.now(),
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
      status: 'new'
    }]);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const removeProduct = useCallback((productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  }, []);

  const addProduct = useCallback((product) => {
    setProducts(prev => [{
      id: `custom-${Date.now()}`,
      brand: 'custom',
      category: 'custom',
      rating: 0,
      specs: { en: product.specs || '', ru: product.specs || '', uz: product.specs || '' },
      color: '#3498db',
      ...product,
      name: {
        en: product.name || '',
        ru: product.name || '',
        uz: product.name || '',
      }
    }, ...prev]);
  }, []);

  return (
    <AppContext.Provider value={{
      products,
      setProducts,
      addProduct,
      removeProduct,
      cart,
      setCart,
      addToCart,
      cartCount,
      supportMessages,
      submitSupportMessage,
      orders,
      setOrders,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

export default AppContext;
