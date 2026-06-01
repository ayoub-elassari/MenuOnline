import { createContext, useContext, useState, useEffect } from 'react';
import initialData from '../data/menuData.json';

const MenuContext = createContext();

const STORAGE_KEY = 'qrmenu_data';

export function MenuProvider({ children }) {
  const [menuData, setMenuData] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Failed to load from localStorage:', e);
    }
    return initialData;
  });

  const [language, setLanguage] = useState('en');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(menuData));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }, [menuData]);

  const addMenuItem = (item) => {
    const newId = Math.max(0, ...menuData.menu.map(i => i.id)) + 1;
    setMenuData(prev => ({
      ...prev,
      menu: [...prev.menu, { ...item, id: newId }],
    }));
  };

  const updateMenuItem = (id, updatedItem) => {
    setMenuData(prev => ({
      ...prev,
      menu: prev.menu.map(item => item.id === id ? { ...item, ...updatedItem } : item),
    }));
  };

  const deleteMenuItem = (id) => {
    setMenuData(prev => ({
      ...prev,
      menu: prev.menu.filter(item => item.id !== id),
    }));
  };

  const resetData = () => {
    setMenuData(initialData);
    localStorage.removeItem(STORAGE_KEY);
  };

  const t = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[language] || obj['en'] || '';
  };

  const isRTL = language === 'ar';

  return (
    <MenuContext.Provider value={{
      menuData,
      language,
      setLanguage,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      resetData,
      t,
      isRTL,
    }}>
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
}
