import React from 'react';
import { Server, Smartphone, Cpu, Image as ImageIcon, Zap } from 'lucide-react';

export default function About() {
  const techStack = [
    {
      category: 'Frontend Engine',
      icon: <Smartphone className="w-5 h-5 text-brand-500" />,
      items: ['React.js + Vite bundling', 'Custom Tailwind design tokens', 'Responsive HTML5 Canvas scaling', 'React Context State Management', 'Axios HTTP credentials interceptors']
    },
    {
      category: 'Backend Pipeline',
      icon: <Server className="w-5 h-5 text-indigo-500" />,
      items: ['Node.js + Express.js API routes', 'Reddit API crawler scraping', 'Custom In-Memory TTL Cache', 'Bcryptjs + JWT tokens system', 'HTTP-Only sessions cookie storage']
    },
    {
      category: 'Deep Tech Systems',
      icon: <Cpu className="w-5 h-5 text-chartreuse-500 dark:text-chartreuse-450" />,
      items: ['IntersectionObserver infinite scroll', 'SaaS glassmorphic style layers', 'SVG noise fractal overlay filters', 'Relative coordinates (x%, y%) drags', 'Canvas ratios equations calculations']
    }
  ];

  return (
    <div className="space-y-12 py-4 max-w-7xl mx-auto px-4 select-none">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-3xl md:text-5xl font-hero font-extrabold tracking-tight">
          System Specifications
        </h1>
        <p className="text-xs font-mono font-bold text-slate-400 dark:text-dark-400 uppercase tracking-widest mt-1.5">
          Technical specifications, frameworks, and architecture patterns.
        </p>
      </div>

      {/* Tech Stack Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {techStack.map((stack, idx) => (
          <div
            key={idx}
            className="glass-panel rounded-3xl p-6 flex flex-col hover:scale-[1.01] transition-transform duration-300 shadow-md border border-white/10"
          >
            <div className="flex items-center gap-3 mb-5 border-b border-slate-200/50 dark:border-white/5 pb-3">
              <div className="p-2 rounded-xl border border-slate-250/50 dark:border-white/5 bg-slate-50 dark:bg-white/5">
                {stack.icon}
              </div>
              <h3 className="font-display font-bold uppercase text-sm tracking-wide text-slate-800 dark:text-dark-100">
                {stack.category}
              </h3>
            </div>
            <ul className="space-y-3 flex-grow">
              {stack.items.map((item, itemIdx) => (
                <li
                  key={itemIdx}
                  className="flex items-start gap-2.5 text-xs font-medium text-slate-650 dark:text-dark-300"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Architecture & Deep Dive Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Core System Flows */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 md:p-8 space-y-6 shadow-xl border border-white/10 dark:border-white/5">
          <h2 className="text-base font-display font-bold uppercase flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            Backend Routing Pipeline
          </h2>

          <div className="space-y-6">
            <div className="relative pl-6 border-l border-brand-500/30 space-y-2">
              <div className="absolute left-[-3.5px] top-1.5 w-2 h-2 rounded-full bg-brand-500" />
              <h4 className="text-[10px] font-mono font-bold text-slate-800 dark:text-dark-100 uppercase tracking-widest">
                1. API Request & Rate-Limiting Check
              </h4>
              <p className="text-xs text-slate-500 dark:text-dark-400 leading-relaxed font-sans">
                React client triggers API calls to `GET /api/memes/:subreddit`. Request routes through rate-limiting middleware inside Express backend.
              </p>
            </div>

            <div className="relative pl-6 border-l border-brand-500/30 space-y-2">
              <div className="absolute left-[-3.5px] top-1.5 w-2 h-2 rounded-full bg-brand-500" />
              <h4 className="text-[10px] font-mono font-bold text-slate-800 dark:text-dark-100 uppercase tracking-widest">
                2. Server TTL Cache Lookup
              </h4>
              <p className="text-xs text-slate-500 dark:text-dark-400 leading-relaxed font-sans">
                Check memory cache. If data matches and is within TTL limit (10 minutes), respond instantly. If cache misses, run Reddit API task.
              </p>
            </div>

            <div className="relative pl-6 border-l border-brand-500/30 space-y-2">
              <div className="absolute left-[-3.5px] top-1.5 w-2 h-2 rounded-full bg-brand-500" />
              <h4 className="text-[10px] font-mono font-bold text-slate-800 dark:text-dark-100 uppercase tracking-widest">
                3. Scraping & Sanitizing Payloads
              </h4>
              <p className="text-xs text-slate-500 dark:text-dark-400 leading-relaxed font-sans">
                Extract JSON values, filter out duplicates, map details to schema arrays, cache responses, and trigger API return headers.
              </p>
            </div>
          </div>
        </div>

        {/* Canvas Engine Technicality */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-6 md:p-8 space-y-6 shadow-xl border border-white/10 dark:border-white/5">
          <h2 className="text-base font-display font-bold uppercase flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-indigo-500" />
            Responsive Vectors Scaling
          </h2>
          <p className="text-xs font-medium text-slate-550 dark:text-dark-400 leading-relaxed font-sans">
            The Meme Editor allows responsive manipulation of overlays (dragging, styling) on the screen using relative percentage-based coords `(x%, y%)`.
          </p>
          <div className="p-4 rounded-2xl bg-white/40 dark:bg-white/5 border border-slate-200/50 dark:border-white/5 text-xs space-y-4 font-mono">
            <div className="space-y-1.5">
              <h4 className="text-slate-800 dark:text-brand-350 font-bold uppercase text-[9px] tracking-wider">Proportional Size Calculation:</h4>
              <p className="text-slate-500 dark:text-slate-400">
                scaledSize = (fontSize / displayWidth) * img.naturalWidth
              </p>
            </div>
            <div className="space-y-1.5">
              <h4 className="text-slate-850 dark:text-brand-350 font-bold uppercase text-[9px] tracking-wider">Relative Pixel Placement:</h4>
              <p className="text-slate-500 dark:text-slate-400">
                pixelX = (item.x / 100) * img.naturalWidth
              </p>
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed italic font-sans">
              * Ratio calculations prevent image fuzziness or coordinate shifts, preserving high definition upon downloads.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
