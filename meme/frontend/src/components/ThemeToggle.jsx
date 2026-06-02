import React from 'react';
import { useMeme } from '../context/MemeContext';
import { Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ThemeToggle() {
  const { darkMode, toggleTheme } = useMeme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-xl border border-slate-200/50 dark:border-dark-800/50 bg-white/50 dark:bg-dark-900/50 hover:bg-slate-100 dark:hover:bg-dark-800 text-slate-650 dark:text-dark-350 transition-all flex items-center justify-center shadow-lg shadow-black/5 hover:scale-[1.05]"
      title="Toggle Light/Dark Theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: darkMode ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
      >
        {darkMode ? (
          <Sun className="w-5 h-5 text-amber-500" />
        ) : (
          <Moon className="w-5 h-5 text-indigo-500" />
        )}
      </motion.div>
    </button>
  );
}
