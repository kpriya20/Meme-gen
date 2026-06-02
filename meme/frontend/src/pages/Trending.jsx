import React, { useState, useEffect, useRef, useCallback } from 'react';
import { memeApi } from '../services/api';
import MemeCard from '../components/MemeCard';
import MemeSkeleton from '../components/MemeSkeleton';
import { Search, RefreshCw, EyeOff, HeartCrack } from 'lucide-react';
import { useMeme } from '../context/MemeContext';

const PRESET_SUBREDDITS = ['all', 'memes', 'dankmemes', 'me_irl', 'wholesomememes', 'funny'];

export default function Trending() {
  const { showToast } = useMeme();
  const [memes, setMemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  
  // Filters
  const [activeSubreddit, setActiveSubreddit] = useState('all');
  const [searchVal, setSearchVal] = useState('');
  const [nsfwFilter, setNsfwFilter] = useState(true); // Hide NSFW by default

  // Loader Ref for Intersection Observer
  const loaderRef = useRef(null);

  const fetchMemes = async (isLoadMore = false) => {
    if (isLoadMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
      setError(null);
    }

    try {
      let response;
      const count = 12;

      if (activeSubreddit === 'all') {
        response = await memeApi.getDefaultMemes(count);
      } else {
        response = await memeApi.getSubredditMemes(activeSubreddit, count);
      }

      if (response && response.memes) {
        if (isLoadMore) {
          setMemes(prev => {
            const existingUrls = new Set(prev.map(m => m.url));
            const newMemes = response.memes.filter(m => !existingUrls.has(m.url));
            return [...prev, ...newMemes];
          });
        } else {
          setMemes(response.memes);
        }
      } else {
        throw new Error('No memes returned from server');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to fetch memes from Reddit');
      showToast(err.message || 'Failed to fetch memes', 'error');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchMemes(false);
  }, [activeSubreddit]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchVal.trim()) return;
    setActiveSubreddit(searchVal.trim().toLowerCase());
    showToast(`Searching r/${searchVal.trim()}`, 'info');
  };

  const handleResetFilters = () => {
    setActiveSubreddit('all');
    setSearchVal('');
    setNsfwFilter(true);
  };

  const handleObserver = useCallback((entries) => {
    const target = entries[0];
    if (target.isIntersecting && !loading && !loadingMore && !error) {
      fetchMemes(true);
    }
  }, [loading, loadingMore, error, activeSubreddit]);

  useEffect(() => {
    const observer = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: '100px',
      threshold: 0.1
    });

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [handleObserver]);

  const displayedMemes = memes.filter(meme => {
    if (nsfwFilter && meme.nsfw) return false;
    return true;
  });

  return (
    <div className="space-y-8 py-4 max-w-7xl mx-auto px-4 select-none">
      {/* 1. Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-5xl font-hero font-extrabold tracking-tight">
            Trending Feed
          </h1>
          <p className="text-xs font-mono font-bold text-slate-400 dark:text-dark-400 uppercase tracking-widest mt-1.5">
            Browse real-time Reddit hot posts with live server-side caching.
          </p>
        </div>

        {/* Refresh button */}
        <button
          onClick={() => fetchMemes(false)}
          className="px-5 py-2.5 rounded-full border border-slate-200 dark:border-white/10 text-slate-700 dark:text-dark-250 hover:bg-slate-100 dark:hover:bg-white/10 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-[0.97]"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading && !loadingMore ? 'animate-spin' : ''}`} />
          Refresh Feed
        </button>
      </div>

      {/* 2. Controls & Search Box (SaaS Glass Panel Card) */}
      <div className="glass-panel rounded-3xl p-6 space-y-5 border border-white/10 dark:border-white/5 shadow-2xl">
        <div className="flex flex-col xl:flex-row gap-4 items-center justify-between">
          {/* Subreddit Presets */}
          <div className="flex flex-wrap gap-2 w-full xl:w-auto">
            {PRESET_SUBREDDITS.map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSubreddit(sub)}
                className={`px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all border ${
                  activeSubreddit === sub
                    ? 'bg-gradient-to-r from-brand-500 to-indigo-600 border-transparent text-white shadow-md'
                    : 'bg-white/40 dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-600 dark:text-dark-300 hover:bg-slate-100 dark:hover:bg-white/10'
                }`}
              >
                {sub === 'all' ? '✨ All Feed' : `r/${sub}`}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="flex gap-2.5 w-full xl:w-96">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Find Subreddit (e.g. funny)..."
                className="w-full pl-10 pr-4 py-3 rounded-full border border-slate-200 dark:border-white/10 bg-white/40 dark:bg-[#121225]/40 text-slate-800 dark:text-dark-100 text-xs focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            </div>
            <button
              type="submit"
              className="py-3 px-5 rounded-full bg-gradient-to-r from-brand-500 to-indigo-600 text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all active:scale-[0.97]"
            >
              Go
            </button>
          </form>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between pt-4 border-t border-slate-200/50 dark:border-white/5 gap-4">
          <div className="flex items-center gap-6">
            {/* NSFW Toggle */}
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={nsfwFilter}
                onChange={(e) => setNsfwFilter(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-10 h-6 bg-slate-200 dark:bg-dark-800 rounded-full peer peer-focus:ring-2 peer-focus:ring-brand-500/20 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500 relative border border-slate-350 dark:border-white/10" />
              <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-dark-400 flex items-center gap-1 uppercase tracking-wide">
                <EyeOff className="w-3.5 h-3.5" />
                Hide NSFW Content
              </span>
            </label>
          </div>

          {(activeSubreddit !== 'all' || !nsfwFilter) && (
            <button
              onClick={handleResetFilters}
              className="text-[10px] font-bold text-brand-500 hover:text-brand-600 dark:text-chartreuse-450 dark:hover:text-chartreuse-500 uppercase tracking-widest"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* 3. Meme Grid Display */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <MemeSkeleton count={12} />
        </div>
      ) : error && memes.length === 0 ? (
        <div className="text-center py-16 rounded-3xl border border-slate-200/50 dark:border-white/5 bg-white/40 dark:bg-white/5 backdrop-blur-md space-y-4 shadow-xl">
          <HeartCrack className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-lg font-display font-bold">Failed to load memes</h3>
          <p className="text-xs font-mono text-slate-400 max-w-md mx-auto">{error}</p>
          <button
            onClick={() => fetchMemes(false)}
            className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-md"
          >
            Try Again
          </button>
        </div>
      ) : displayedMemes.length === 0 ? (
        <div className="text-center py-16 rounded-3xl border border-slate-200/50 dark:border-white/5 bg-white/40 dark:bg-white/5 backdrop-blur-md space-y-2 shadow-xl">
          <EyeOff className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-lg font-display font-bold">No results found</h3>
          <p className="text-xs font-semibold text-slate-450">Try toggling off &quot;Hide NSFW Content&quot; or search another subreddit.</p>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedMemes.map((meme, idx) => (
              <MemeCard key={`${meme.url}-${idx}`} meme={meme} />
            ))}
          </div>

          {/* Infinite Scroll target */}
          <div ref={loaderRef} className="py-8 flex justify-center">
            {loadingMore && (
              <div className="flex items-center gap-2 text-slate-400">
                <RefreshCw className="w-4 h-4 animate-spin text-brand-500" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Loading more cards...</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
