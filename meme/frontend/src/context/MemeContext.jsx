import React, { createContext, useContext, useState, useEffect } from 'react';

const MemeContext = createContext();

export function MemeProvider({ children }) {
  // Theme State
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('memeverse_theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Favorites State
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('memeverse_favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // Local Statistics State
  const [stats, setStats] = useState(() => {
    const savedStats = localStorage.getItem('memeverse_stats');
    return savedStats ? JSON.parse(savedStats) : { viewed: 0, generated: 0 };
  });

  // Toast Notifications State
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

  // Sync Theme with DOM
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('memeverse_theme', theme);
  }, [theme]);

  // Sync Favorites with LocalStorage
  useEffect(() => {
    localStorage.setItem('memeverse_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Sync Stats with LocalStorage
  useEffect(() => {
    localStorage.setItem('memeverse_stats', JSON.stringify(stats));
  }, [stats]);

  // Toast Helper
  const showToast = (message, type = 'info') => {
    setToast({ show: true, message, type });
    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  // Toggle Theme
  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    showToast(`Switched to ${theme === 'light' ? 'Dark' : 'Light'} Mode`, 'info');
  };

  // Add Favorite
  const addFavorite = (meme) => {
    if (favorites.some(fav => fav.url === meme.url)) {
      showToast('Meme already in Favorites!', 'warning');
      return;
    }
    setFavorites(prev => [meme, ...prev]);
    showToast('Saved to Favorites!', 'success');
  };

  // Remove Favorite
  const removeFavorite = (url) => {
    setFavorites(prev => prev.filter(fav => fav.url !== url));
    showToast('Removed from Favorites', 'info');
  };

  const isFavorite = (url) => {
    return favorites.some(fav => fav.url === url);
  };

  // Increment Statistics
  const incrementViewed = () => {
    setStats(prev => ({ ...prev, viewed: prev.viewed + 1 }));
  };

  const incrementGenerated = () => {
    setStats(prev => ({ ...prev, generated: prev.generated + 1 }));
  };

  return (
    <MemeContext.Provider
      value={{
        theme,
        toggleTheme,
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        stats,
        incrementViewed,
        incrementGenerated,
        toast,
        showToast,
        setToast
      }}
    >
      {children}
    </MemeContext.Provider>
  );
}

export function useMeme() {
  const context = useContext(MemeContext);
  if (!context) {
    throw new Error('useMeme must be used within a MemeProvider');
  }
  return context;
}
