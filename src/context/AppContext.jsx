import React, { createContext, useState, useContext } from 'react';

// Создаём контекст
const AppContext = createContext();

// Поставщик контекста
export const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null); // null — не авторизован

  // Функция для входа
  const login = (userData) => {
    setUser(userData);
  };

  // Функция для выхода
  const logout = () => {
    setUser(null);
    setCart([]); // опционально: очищаем корзину при выходе
  };

  const value = {
    cart,
    setCart,
    user,
    login,
    logout
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Хук для удобного использования контекста
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

