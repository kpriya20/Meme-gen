import React from 'react';
import { Link } from 'react-router-dom';
import { useMeme } from '../context/MemeContext';
import MemeCard from '../components/MemeCard';
import { Heart, ArrowRight } from 'lucide-react';

export default function Favorites() {
  const { favorites } = useMeme();

  return (
    <div className="space-y-8 py-4 max-w-7xl mx-auto px-4 select-none">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-5xl font-hero font-extrabold tracking-tight">
          Favorites Deck
        </h1>
        <p className="text-xs font-mono font-bold text-slate-400 dark:text-dark-400 uppercase tracking-widest mt-1.5">
          Explore and manage memes you have favorited and saved locally.
        </p>
      </div>

      {/* Favorites Display */}
      {favorites.length === 0 ? (
        <div className="text-center py-20 rounded-3xl border border-slate-200/50 dark:border-white/5 bg-white/40 dark:bg-white/5 backdrop-blur-md space-y-6 max-w-xl mx-auto shadow-2xl px-6">
          <div className="w-16 h-16 rounded-full bg-coral-500/10 text-coral-500 flex items-center justify-center mx-auto border border-coral-500/25">
            <Heart className="w-6 h-6 fill-current animate-pulse" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-display font-bold">Your favorites deck is empty</h3>
            <p className="text-xs font-semibold text-slate-500 max-w-sm mx-auto leading-relaxed">
              When browsing trending subreddits, click the quick hover heart action on any card to pin it here.
            </p>
          </div>
          <Link
            to="/trending"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-brand-500 to-indigo-600 text-white font-bold text-xs uppercase tracking-widest shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 transition-all hover:scale-[1.02] active:scale-[0.97] mx-auto"
          >
            Browse Memes
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favorites.map((meme, idx) => (
            <MemeCard key={`${meme.url}-${idx}`} meme={meme} />
          ))}
        </div>
      )}
    </div>
  );
}
