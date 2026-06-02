import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMeme } from '../context/MemeContext';
import { Heart, Share2, Copy, Edit3, ArrowUp, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MemeCard({ meme }) {
  const { addFavorite, removeFavorite, isFavorite, showToast, incrementViewed } = useMeme();
  const navigate = useNavigate();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [heartAnimate, setHeartAnimate] = useState(false);

  const favorited = isFavorite(meme.url);

  // Format upvote counts (e.g., 15.2k)
  const formatUps = (count) => {
    if (!count) return 0;
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count;
  };

  // Copy Meme Link
  const handleCopyLink = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(meme.url);
      showToast('Link copied to clipboard!', 'success');
    } catch (err) {
      showToast('Failed to copy link', 'error');
    }
  };

  // Share Meme
  const handleShare = async (e) => {
    e.stopPropagation();
    if (navigator.share) {
      try {
        await navigator.share({
          title: meme.title,
          text: `Check out this meme from r/${meme.subreddit}!`,
          url: meme.url,
        });
        showToast('Shared successfully!', 'success');
      } catch (err) {
        if (err.name !== 'AbortError') {
          showToast('Failed to share', 'error');
        }
      }
    } else {
      handleCopyLink(e);
    }
  };

  // Toggle Favorite
  const handleFavoriteToggle = (e) => {
    e.stopPropagation();
    setHeartAnimate(true);
    setTimeout(() => setHeartAnimate(false), 350);

    if (favorited) {
      removeFavorite(meme.url);
    } else {
      addFavorite(meme);
    }
  };

  // Navigate to editor with this template
  const handleEditMeme = (e) => {
    e.stopPropagation();
    navigate('/generator', { state: { templateMeme: meme } });
  };

  return (
    <div 
      className="group glass-card overflow-hidden flex flex-col p-4 h-full relative cursor-pointer"
      onMouseEnter={incrementViewed}
      onClick={handleEditMeme}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between mb-3 select-none">
        <div className="flex flex-col min-w-0">
          <span className="text-[10px] font-mono font-bold px-2.5 py-1 bg-brand-500/10 text-brand-600 dark:text-chartreuse-400 border border-brand-500/20 rounded-full w-fit uppercase tracking-wider">
            r/{meme.subreddit}
          </span>
          <span className="text-[10px] font-semibold text-slate-400 dark:text-dark-400 mt-2 truncate">
            Posted by {meme.author}
          </span>
        </div>
        {meme.nsfw && (
          <span className="text-[9px] font-black text-rose-500 bg-rose-500/10 border border-rose-500/30 px-2 py-0.5 rounded-full">
            NSFW
          </span>
        )}
      </div>

      {/* Card Image Wrapper with slide-up actions overlay */}
      <div className="relative aspect-square w-full rounded-2xl bg-slate-50 dark:bg-dark-950 overflow-hidden flex items-center justify-center border border-slate-200/50 dark:border-white/5">
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-dark-900">
            <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        
        {imageError ? (
          <div className="flex flex-col items-center justify-center p-4 text-center text-slate-450 dark:text-dark-500 gap-2">
            <ImageIcon className="w-8 h-8" />
            <span className="text-xs font-bold">Failed to load image</span>
          </div>
        ) : (
          <img
            src={meme.url}
            alt={meme.title}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`max-h-full max-w-full object-contain transition-all duration-500 group-hover:scale-[1.03] ${
              imageLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-95 blur-sm'
            }`}
          />
        )}

        {/* Hover slide-up quick actions toolbar */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent p-3 flex items-center justify-around translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-out z-20">
          {/* Edit Button */}
          <button
            onClick={handleEditMeme}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-110 active:scale-95"
            title="Edit Meme Template"
          >
            <Edit3 className="w-4 h-4" />
          </button>

          {/* Copy Link Button */}
          <button
            onClick={handleCopyLink}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-110 active:scale-95"
            title="Copy URL link"
          >
            <Copy className="w-4 h-4" />
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all hover:scale-110 active:scale-95"
            title="Share"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Favorites Button */}
          <button
            onClick={handleFavoriteToggle}
            className={`p-2.5 rounded-full transition-all ${
              favorited 
                ? 'text-coral-500 bg-coral-500/20 scale-110' 
                : 'text-white bg-white/10 hover:bg-white/20 hover:text-coral-500 hover:scale-110'
            } ${heartAnimate ? 'animate-heart-bounce' : ''}`}
            title={favorited ? "Remove from Favorites" : "Add to Favorites"}
          >
            <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Card Title */}
      <h3 className="text-sm font-display font-semibold text-slate-800 dark:text-dark-100 mt-4 line-clamp-2 min-h-[2.5rem]" title={meme.title}>
        {meme.title}
      </h3>

      {/* Card Static Footer */}
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-200/50 dark:border-white/5 select-none">
        <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-500 dark:text-dark-400 bg-slate-100/50 dark:bg-dark-900/50 px-2.5 py-1 rounded-full border border-slate-200 dark:border-white/5">
          <ArrowUp className="w-3.5 h-3.5 text-brand-500" />
          <span>{formatUps(meme.ups)}</span>
        </div>
      </div>
    </div>
  );
}
