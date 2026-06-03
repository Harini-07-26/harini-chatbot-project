import React from 'react';

export default function LoadingState() {
  return (
    <div className="flex gap-4 items-start max-w-3xl mr-auto animate-fade-in">
      {/* Bot Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
        <svg className="w-5 h-5 text-slate-950 font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </div>

      {/* Typing Bubble */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl px-5 py-4 shadow-xl backdrop-blur-md flex items-center gap-1.5">
        <span className="sr-only">Copilot is thinking...</span>
        <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2.5 h-2.5 bg-emerald-400/80 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2.5 h-2.5 bg-emerald-400/60 rounded-full animate-bounce"></div>
      </div>
    </div>
  );
}
