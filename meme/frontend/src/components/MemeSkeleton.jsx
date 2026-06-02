import React from 'react';

export default function MemeSkeleton({ count = 1 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div 
          key={index}
          className="rounded-2xl border border-slate-200/50 dark:border-dark-800/50 bg-white/50 dark:bg-dark-900/50 backdrop-blur-sm overflow-hidden p-4 flex flex-col gap-4 animate-pulse"
        >
          {/* Card Header */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <div className="h-4 w-28 bg-slate-200 dark:bg-dark-800 rounded-full" />
              <div className="h-3 w-20 bg-slate-200 dark:bg-dark-800 rounded-full" />
            </div>
            <div className="h-6 w-16 bg-slate-200 dark:bg-dark-800 rounded-full" />
          </div>

          {/* Card Image */}
          <div className="aspect-square w-full bg-slate-200 dark:bg-dark-800 rounded-xl" />

          {/* Card Title */}
          <div className="h-4 w-3/4 bg-slate-200 dark:bg-dark-800 rounded-full mt-2" />

          {/* Card Footer Actions */}
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-dark-800">
            <div className="h-4 w-12 bg-slate-200 dark:bg-dark-800 rounded-full" />
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-slate-200 dark:bg-dark-800 rounded-full" />
              <div className="h-8 w-8 bg-slate-200 dark:bg-dark-800 rounded-full" />
              <div className="h-8 w-8 bg-slate-200 dark:bg-dark-800 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
