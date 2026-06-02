import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useMeme } from '../context/MemeContext';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, Laugh, LogOut, Home, Sparkles, TrendingUp, Heart, Info } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { theme, toggleTheme, favorites } = useMeme();
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: <Home className="w-5 h-5" /> },
    { name: 'Studio', path: '/generator', icon: <Sparkles className="w-5 h-5" /> },
    { name: 'Trending', path: '/trending', icon: <TrendingUp className="w-5 h-5" /> },
    { name: 'Favorites', path: '/favorites', icon: <Heart className="w-5 h-5" /> },
    { name: 'Specs', path: '/about', icon: <Info className="w-5 h-5" /> },
  ];

  return (
    <>
      {/* 1. Desktop Navbar: Floating glassmorphism pill, center aligned */}
      <header className="hidden md:block sticky top-0 z-40 w-full px-4 pt-4 select-none">
        <div className="max-w-5xl mx-auto glass-pill px-6 py-2.5 flex items-center justify-between border border-white/10 dark:border-white/5 relative z-40 shadow-xl transition-all">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-full bg-gradient-to-r from-brand-500 to-indigo-600 text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
              <Laugh className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-hero font-extrabold text-base tracking-tight bg-gradient-to-r from-brand-500 to-indigo-600 dark:from-brand-400 dark:to-chartreuse-450 bg-clip-text text-transparent italic">
              MemeVerse
            </span>
          </Link>

          {/* Navigation Items with Framer Motion layoutId pill bubble */}
          <nav className="flex items-center gap-1.5 relative">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-4.5 py-2 rounded-full text-xs font-bold tracking-wide transition-all relative z-10 duration-200 ${
                      isActive
                        ? 'text-white font-extrabold'
                        : 'text-[#6B6B8A] hover:text-[#4F35FF] dark:hover:text-chartreuse-400'
                    }`
                  }
                >
                  {/* Sliding bubble - Gradient indicator with drop shadow */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabBubble"
                      className="absolute inset-0 bg-gradient-to-r from-[#4F35FF] to-[#7C3AED] rounded-full z-[-1] shadow-[0_4px_16px_rgba(79,53,255,0.35)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}

                  <span className="flex items-center gap-1.5">
                    {item.name}
                    {item.name === 'Favorites' && favorites.length > 0 && (
                      <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FF4060] text-white animate-badge-pulse">
                        {favorites.length}
                      </span>
                    )}
                  </span>
                </NavLink>
              );
            })}
          </nav>

          {/* Theme, User Profile & Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-slate-200 dark:border-white/5 text-[#6B6B8A] hover:text-[#4F35FF] dark:hover:text-chartreuse-400 hover:rotate-[-20deg] transition-all duration-200 flex items-center justify-center aspect-square"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-chartreuse-500" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* User Profile / Logout */}
            {user && (
              <div className="flex items-center gap-2 border-l border-slate-200 dark:border-dark-850 pl-3">
                <span className="text-sm font-semibold text-[#6B6B8A] hover:text-[#4F35FF] transition-colors cursor-default">
                  u/{user.username}
                </span>
                <button
                  onClick={logout}
                  className="p-2 rounded-full border border-transparent hover:border-rose-500/10 text-slate-500 hover:text-rose-500 dark:text-dark-405 dark:hover:text-rose-400 hover:bg-rose-500/5 transition-all flex items-center justify-center"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 2. Mobile Navbar: Elegant Bottom Navigation capsule */}
      <header className="block md:hidden fixed bottom-4 left-4 right-4 z-50 select-none">
        <div className="glass-pill px-4 py-2 border border-white/10 dark:border-white/5 shadow-2xl relative flex items-center justify-between">
          <nav className="flex items-center justify-around w-full relative">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className="flex flex-col items-center gap-0.5 py-1 px-3 relative z-10 transition-all text-slate-500 dark:text-dark-350"
                >
                  {/* Sliding bubble background for mobile bottom navigation */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabBubbleMobile"
                      className="absolute inset-0 bg-brand-500/10 dark:bg-chartreuse-500/15 rounded-2xl z-[-1]"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}

                  <span className={`transition-transform duration-250 ${isActive ? 'scale-110 text-brand-500 dark:text-chartreuse-400' : ''}`}>
                    {item.icon}
                  </span>

                  <span className={`text-[9px] font-bold tracking-tight uppercase transition-colors ${isActive ? 'text-brand-600 dark:text-chartreuse-300 font-extrabold' : 'text-slate-455 dark:text-dark-400'}`}>
                    {item.name === 'Favorites' && favorites.length > 0 ? (
                      <span className="flex items-center gap-1">
                        {item.name}
                        <span className="text-[8px] bg-brand-500 text-white rounded-full px-1">
                          {favorites.length}
                        </span>
                      </span>
                    ) : (
                      item.name
                    )}
                  </span>
                </NavLink>
              );
            })}

            {/* Quick Actions (Theme & Logout) on mobile */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-dark-850">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-slate-500 dark:text-dark-300"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4.5 h-4.5 text-chartreuse-500" />
                ) : (
                  <Moon className="w-4.5 h-4.5 text-brand-500" />
                )}
              </button>
              {user && (
                <button
                  onClick={logout}
                  className="p-2 rounded-full text-rose-500"
                  title="Sign Out"
                >
                  <LogOut className="w-4.5 h-4.5" />
                </button>
              )}
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
