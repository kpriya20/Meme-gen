import React from 'react';
import { Laugh, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/50 dark:border-dark-800/50 bg-white/40 dark:bg-dark-950/40 backdrop-blur-sm py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Laugh className="w-5 h-5 text-brand-500" />
            <span className="font-semibold text-slate-700 dark:text-dark-200">
              MemeVerse Engine
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-dark-400 text-center md:text-left">
            &copy; {new Date().getFullYear()} MemeVerse. Designed for CSE Portfolio & Showcase.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-dark-800 text-slate-600 dark:text-dark-300 font-medium border border-slate-200/50 dark:border-dark-700/50">
              v1.0.0 Stable
            </span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-slate-600 dark:hover:text-dark-100 transition-colors"
              aria-label="GitHub Repository"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
