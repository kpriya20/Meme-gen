import React, { createContext, useState, useEffect, useContext } from 'react';
import { authService } from '../services/authService';
import { useMeme } from './MemeContext';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { showToast } = useMeme();

  // Check auth state on startup (silent refresh)
  const checkAuth = async () => {
    try {
      const data = await authService.refresh();
      if (data && data.success) {
        setUser(data.user);
        setIsAuthenticated(true);
      }
    } catch (err) {
      // Normal flow: guest user / session expired
      console.log('No active session found.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  // Login handler
  const login = async (email, password) => {
    try {
      const data = await authService.login(email, password);
      if (data && data.success) {
        setUser(data.user);
        setIsAuthenticated(true);
        showToast(data.message || 'Welcome back to MemeVerse!', 'success');
        return data.user;
      }
    } catch (err) {
      showToast(err.message || 'Login failed. Please check credentials.', 'error');
      throw err;
    }
  };

  // Register handler
  const register = async (name, username, email, password) => {
    try {
      const data = await authService.register(name, username, email, password);
      if (data && data.success) {
        setUser(data.user);
        setIsAuthenticated(true);
        showToast(data.message || 'Account created successfully!', 'success');
        return data.user;
      }
    } catch (err) {
      showToast(err.message || 'Registration failed.', 'error');
      throw err;
    }
  };

  // Forgot password helper
  const forgotPassword = async (email) => {
    try {
      const data = await authService.forgotPassword(email);
      showToast(data.message || 'Password reset link sent!', 'success');
      return data;
    } catch (err) {
      showToast(err.message || 'Failed to send reset link.', 'error');
      throw err;
    }
  };

  // Logout handler
  const logout = async () => {
    try {
      await authService.logout();
      setUser(null);
      setIsAuthenticated(false);
      showToast('Logged out successfully!', 'success');
    } catch (err) {
      showToast('Logout failed.', 'error');
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    forgotPassword,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
