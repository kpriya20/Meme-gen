import React from 'react';
import { Laugh } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AuthForm({ title, subtitle, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full max-w-[440px] rounded-3xl border border-slate-200/50 dark:border-dark-800/50 bg-white/40 dark:bg-dark-950/40 backdrop-blur-md p-6 md:p-8 shadow-2xl relative overflow-hidden"
    >
      {/* Decorative Orbs */}
      <div className="absolute top-[-50px] right-[-50px] w-24 h-24 bg-brand-500/10 rounded-full filter blur-xl pointer-events-none" />
      <div className="absolute bottom-[-50px] left-[-50px] w-24 h-24 bg-indigo-500/10 rounded-full filter blur-xl pointer-events-none" />

      {/* Header Logo */}
      <div className="flex flex-col items-center mb-6 text-center">
        <div className="flex items-center gap-2 mb-2 bg-gradient-to-r from-brand-500 to-indigo-500 p-2 rounded-2xl shadow-lg shadow-brand-500/20">
          <Laugh className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-brand-600 via-indigo-600 to-indigo-700 dark:from-brand-400 dark:via-indigo-400 dark:to-indigo-500 bg-clip-text text-transparent">
          MemeVerse
        </span>
        <h2 className="text-lg font-bold text-slate-800 dark:text-dark-100 mt-3">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-dark-400 mt-1">
            {subtitle}
          </p>
        )}
      </div>

      {/* Form Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
