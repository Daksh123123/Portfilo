import React, { useEffect } from 'react';
import { AccentColor } from '../types';
import { ACCENT_CONFIGS } from '../utils/themeUtils';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  accent: AccentColor;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, accent, onClose }) => {
  const currentAccent = ACCENT_CONFIGS[accent];

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-in max-w-sm w-full">
      <div className={`p-4 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl flex items-center justify-between gap-3 text-xs font-mono text-white ${currentAccent.glow}`}>
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className={`w-4 h-4 shrink-0 ${currentAccent.text}`} />
          <span>{message}</span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
