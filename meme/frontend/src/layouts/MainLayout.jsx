import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Toast from '../components/Toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-light-bg text-slate-900 dark:bg-dark-bg dark:text-dark-100 transition-colors duration-300 relative bg-grain overflow-hidden">
      {/* Viewport-fixed atmospheric ambient glows */}
      <div className="ambient-glow-orb-1" />
      <div className="ambient-glow-orb-2" />

      {/* Grid Pattern Layer */}
      <div className="absolute inset-0 bg-grid-pattern z-0 opacity-70 pointer-events-none" />

      {/* Floating Navbar Pill */}
      <Navbar />

      {/* Page Transitions Wrap */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Global Toast Message alerts */}
      <Toast />
    </div>
  );
}
