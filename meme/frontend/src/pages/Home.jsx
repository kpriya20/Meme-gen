import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useMeme } from '../context/MemeContext';
import { memeApi } from '../services/api';
import { Sparkles, ArrowRight, RefreshCw, Zap, TrendingUp, Eye, Download, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

// Custom CountUp Component using requestAnimationFrame
function AnimatedNumber({ value }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value, 10);
    if (isNaN(end) || end === 0) {
      setCount(0);
      return;
    }
    const duration = 1200; // 1.2s animation
    let startTime = null;

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const current = Math.min(Math.floor((progress / duration) * end), end);
      setCount(current);
      if (progress < duration) {
        window.requestAnimationFrame(animate);
      }
    }
    const animId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(animId);
  }, [value]);

  return <>{count}</>;
}

export default function Home() {
  const { stats, favorites } = useMeme();
  const [randomMeme, setRandomMeme] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchHeroMeme = async () => {
    setLoading(true);
    try {
      const response = await memeApi.getRandomMemes(1);
      if (response && response.memes && response.memes.length > 0) {
        setRandomMeme(response.memes[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHeroMeme();
  }, []);

  const statsItems = [
    { label: 'Memes Viewed', value: stats.viewed, icon: <Eye className="w-5 h-5 text-[#4F35FF]" />, desc: 'SCROLL VIEWS' },
    { label: 'Memes Compiled', value: stats.generated, icon: <Download className="w-5 h-5 text-[#4F35FF]" />, desc: 'STUDIO EXPORTS' },
    { label: 'Favorites Saved', value: favorites.length, icon: <Heart className="w-5 h-5 text-[#4F35FF]" />, desc: 'SAVED DECK' },
  ];

  return (
    <div className="space-y-16 pb-12 select-none">
      {/* 1. Hero Section */}
      <section className="relative min-h-[75vh] flex items-center justify-center rounded-[24px] overflow-hidden py-12 px-6 md:px-12 glass-panel border border-white/90 shadow-[0_8px_48px_rgba(79,53,255,0.08)]">
        {/* Local decorative gradients */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-40">
          <div className="absolute top-[-20%] right-[-20%] w-[350px] h-[350px] rounded-full bg-brand-500/20 filter blur-[80px] animate-aurora" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] rounded-full bg-chartreuse-500/20 filter blur-[80px] animate-aurora" style={{ animationDelay: '-8s' }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10 w-full">
          {/* Hero Left Pane with Staggered Framer Motion Animation */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Badge Upgrade */}
            <motion.div 
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#4F35FF]/20 text-[#4F35FF] dark:text-[#CAFF00] text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#4F35FF]/10 to-[#CAFF00]/15"
            >
              <Sparkles className="w-4 h-4 text-[#4F35FF] filter drop-shadow-[0_0_8px_rgba(79,53,255,0.6)]" />
              Creator Studio Tool Meets Reddit Engine
            </motion.div>
            
            {/* Headline */}
            <motion.h1 
              variants={{
                hidden: { y: 30, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
              }}
              className="text-4xl md:text-5xl lg:text-7xl font-hero font-[900] tracking-tight leading-none text-[#12111A] dark:text-white"
              style={{ textShadow: '0 2px 40px rgba(79,53,255,0.08)' }}
            >
              Create, Edit & Share <br/>
              <span className="bg-gradient-to-r from-[#4F35FF] via-[#8B5CF6] to-[#C084FC] bg-clip-text text-transparent italic filter drop-shadow-[0_4px_24px_rgba(79,53,255,0.3)]">
                Internet Culture
              </span>
            </motion.h1>
            
            {/* Paragraph Subtext */}
            <motion.p 
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: { y: 0, opacity: 1 }
              }}
              className="text-[#6B6B8A] dark:text-dark-300 max-w-xl text-[1.0625rem] leading-relaxed mx-auto lg:mx-0 font-sans"
            >
              Clean, vector-accurate meme editor built for digital creators. Drag, drop, compile presets, toggle dark workspaces, and download HD renders instantly.
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div 
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: { y: 0, opacity: 1 }
              }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2"
            >
              <Link
                to="/generator"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-[#4F35FF] to-[#7C3AED] hover:from-[#5C45EB] hover:to-[#8B5CF6] text-white font-bold text-xs uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 hover:-translate-y-0.5"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 8px 24px rgba(79,53,255,0.4)' }}
              >
                Launch Studio
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/trending"
                className="px-6 py-3 rounded-full border-[1.5px] border-[#4F35FF]/30 text-[#4F35FF] dark:text-chartreuse-400 bg-[#4F35FF]/5 hover:bg-[#4F35FF]/10 hover:border-[#4F35FF] font-bold text-xs uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
              >
                Browse Trending
              </Link>
            </motion.div>
          </motion.div>

          {/* Quick Random Meme Widget - Slide-in and Tilt animation */}
          <motion.div 
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="w-full max-w-sm rounded-[28px] border border-[#4F35FF]/12 dark:border-white/5 p-5 bg-white dark:bg-[#121225] shadow-[0_24px_80px_rgba(79,53,255,0.18),_0_4px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.5)] relative overflow-hidden -rotate-1 hover:rotate-0 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]">
              {/* Colored Top Accent Stripe */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4F35FF] via-[#7C3AED] to-[#C084FC]" />

              <div className="flex items-center justify-between mb-4 border-b border-slate-200/50 dark:border-white/5 pb-3 mt-1">
                <span className="text-[11px] font-mono font-bold text-[#4F35FF] dark:text-brand-350 uppercase tracking-[0.1em] flex items-center gap-1.5">
                  <div className="bg-[#4F35FF] p-0.5 rounded-full w-5 h-5 flex items-center justify-center">
                    <Zap className="w-3 h-3 text-[#CAFF00]" />
                  </div>
                  Quick Preset
                </span>
                <button
                  onClick={fetchHeroMeme}
                  disabled={loading}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 text-[#4F35FF] dark:text-[#CAFF00] transition-colors"
                  title="Load template"
                >
                  <RefreshCw className={`w-3.5 h-3.5 hover:rotate-[360deg] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>

              {loading ? (
                <div className="aspect-square w-full rounded-2xl bg-slate-100 dark:bg-dark-900/50 animate-pulse flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-[#4F35FF] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : randomMeme ? (
                <div className="space-y-4">
                  {/* Inner image frame shadow */}
                  <div className="aspect-square w-full bg-slate-100/50 dark:bg-dark-950/50 overflow-hidden flex items-center justify-center border border-slate-250/20 dark:border-white/5 relative group rounded-2xl shadow-[inset_0_2px_8px_rgba(0,0,0,0.1)]">
                    <img
                      src={randomMeme.url}
                      alt={randomMeme.title}
                      className="max-h-full max-w-full object-contain p-1"
                    />
                    <Link
                      to="/generator"
                      state={{ templateMeme: randomMeme }}
                      className="absolute inset-0 bg-[#4F35FF]/90 dark:bg-slate-950/90 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-xs font-bold uppercase text-white gap-2 rounded-2xl"
                    >
                      <span className="tracking-wider">Load In Studio</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded-full bg-[#CAFF00] text-[#0D0D0F] font-mono text-[10px] font-bold uppercase tracking-wide">
                        r/{randomMeme.subreddit}
                      </span>
                    </div>
                    <p className="text-[15px] text-[#12111A] dark:text-dark-100 font-bold truncate mt-1">{randomMeme.title}</p>
                  </div>
                </div>
              ) : (
                <div className="aspect-square w-full bg-slate-100/50 dark:bg-dark-950/50 flex items-center justify-center text-xs text-slate-400">
                  Failed to fetch template
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Session Analytics Section */}
      <section className="space-y-6 max-w-7xl mx-auto">
        <div className="text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-display font-bold tracking-tight">
            Session Analytics
          </h2>
          <p className="text-xs font-mono font-bold text-slate-400 dark:text-dark-400 uppercase tracking-widest mt-1">
            Track metrics and cache performance in real-time.
          </p>
        </div>

        {/* Staggered entry list on scroll */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statsItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="rounded-[20px] border border-dashed border-[#4F35FF]/20 bg-gradient-to-br from-[#4F35FF]/5 to-[#7C3AED]/3 p-6 flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300 shadow-md"
            >
              <div className="space-y-1">
                <span className="block text-[10px] font-mono font-bold text-slate-450 dark:text-dark-400 uppercase tracking-widest">
                  {item.desc}
                </span>
                <span className="block text-sm font-semibold text-slate-700 dark:text-dark-250">
                  {item.label}
                </span>
              </div>
              <div className="flex items-end justify-between mt-6">
                <span className="block text-[2.5rem] font-display font-extrabold tracking-tighter text-[#4F35FF] dark:text-chartreuse-400 leading-none">
                  <AnimatedNumber value={item.value} />
                </span>
                <div className="p-2.5 rounded-full bg-[#4F35FF]/10 flex items-center justify-center">
                  {item.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. CTA Grid Info Banner */}
      <section className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl p-8 overflow-hidden bg-gradient-to-r from-[#4F35FF] via-[#7C3AED] to-[#9333EA] flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl hover:shadow-2xl transition-all duration-300">
          {/* Muted background icon details */}
          <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-[0.08] pointer-events-none z-0">
            <TrendingUp className="w-64 h-64 text-white" />
          </div>

          <div className="space-y-2 max-w-xl text-center md:text-left relative z-10">
            <h3 className="text-xl font-display font-bold text-white">
              Looking to design a completely original concept?
            </h3>
            <p className="text-sm font-medium text-white/80 leading-relaxed font-sans">
              Drag text boxes, set colors, configure text outlines, bold parameters, and compile templates in seconds.
            </p>
          </div>
          <Link
            to="/generator"
            className="px-6 py-3 rounded-full bg-white text-[#4F35FF] font-bold text-xs uppercase tracking-widest shadow-md hover:shadow-[0_0_24px_rgba(79,53,255,0.65)] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 relative z-10"
          >
            Launch Editor
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
