import React from 'react';
import { useMeme } from '../context/MemeContext';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export default function Toast() {
  const { toast, setToast } = useMeme();

  if (!toast.show) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />
  };

  const borderColors = {
    success: 'border-emerald-500/30',
    error: 'border-rose-500/30',
    warning: 'border-amber-500/30',
    info: 'border-blue-500/30'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl glass-panel border ${borderColors[toast.type]} shadow-2xl max-w-sm`}>
        <div className="flex-shrink-0">
          {icons[toast.type] || icons.info}
        </div>
        <p className="text-sm font-medium text-slate-700 dark:text-dark-200">
          {toast.message}
        </p>
        <button
          onClick={() => setToast(prev => ({ ...prev, show: false }))}
          className="ml-auto text-slate-400 hover:text-slate-600 dark:hover:text-dark-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
