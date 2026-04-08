import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ message, onRetry }) => (
  <div className="glass-card rounded-3xl p-8 flex flex-col items-center gap-4 text-center animate-fadeIn border border-red-500/10">
    <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
      <AlertTriangle className="w-7 h-7 text-red-400" strokeWidth={1.5} />
    </div>
    <div>
      <h3 className="font-display font-600 text-frost text-lg mb-2">Something went wrong</h3>
      <p className="text-frost-dim text-sm font-body max-w-sm leading-relaxed">
        {message || 'Unable to fetch weather data. Please check the city name and try again.'}
      </p>
    </div>
    {onRetry && (
      <button
        onClick={onRetry}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-lavender-faint border border-lavender/20
          text-lavender-light text-sm font-display font-500
          hover:bg-lavender/20 transition-all duration-300 hover:shadow-glow-lavender
          active:scale-95"
      >
        <RefreshCw className="w-4 h-4" strokeWidth={1.5} />
        Try Again
      </button>
    )}
  </div>
);

export default ErrorMessage;
