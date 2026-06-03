'use client';

import React, { useState, useRef, useEffect } from 'react';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

export default function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea height as user types
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  }, [text]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() === '' || isLoading) return;
    onSendMessage(text.trim());
    setText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-4 py-4 sm:py-6">
      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto relative flex items-center bg-slate-900/60 border border-slate-800 rounded-2xl p-1.5 focus-within:ring-2 focus-within:ring-emerald-500/50 focus-within:border-emerald-500 transition-all duration-300 shadow-2xl">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isLoading ? "Copilot is typing..." : "Ask a question about AI engineering..."}
          disabled={isLoading}
          rows={1}
          className="flex-1 max-h-40 min-h-[44px] bg-transparent text-slate-100 placeholder-slate-500 pl-4 pr-14 py-3 focus:outline-none resize-none overflow-y-auto text-sm leading-relaxed scrollbar-none disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={text.trim() === '' || isLoading}
          className={`absolute right-3 bottom-3 p-2 rounded-xl flex items-center justify-center transition-all duration-300 shadow-md ${
            text.trim() !== '' && !isLoading
              ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 hover:scale-105 active:scale-95 shadow-emerald-500/20'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }`}
        >
          <svg className="w-5 h-5 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9-2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
      <div className="max-w-3xl mx-auto text-center mt-2.5">
        <p className="text-[10px] text-slate-500">
          Press Enter to send. Press Shift + Enter for a new line.
        </p>
      </div>
    </div>
  );
}
