import React from 'react';
import { useLocation } from 'react-router-dom';
import MemeEditor from '../components/MemeEditor';
import { Sparkles } from 'lucide-react';

export default function MemeGenerator() {
  const location = useLocation();
  
  // Extract custom state template if navigated from MemeCard "Edit"
  const templateMeme = location.state?.templateMeme;
  const initialMemeUrl = templateMeme?.url || null;

  return (
    <div className="space-y-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          Interactive Canvas Engine
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-dark-100 tracking-tight">
          Meme Creator Studio
        </h1>
        <p className="text-sm text-slate-500 dark:text-dark-400">
          Upload your own template image or modify Reddit meme templates. Double click or drag text blocks anywhere on the workspace.
        </p>
      </div>

      {/* Editor component */}
      <div className="mt-8">
        <MemeEditor initialMemeUrl={initialMemeUrl} />
      </div>
    </div>
  );
}
