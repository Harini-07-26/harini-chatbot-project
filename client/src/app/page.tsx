'use client';

import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { sendMessage, addLocalMessage, clearMessages } from '../store/chatSlice';
import { Message } from '../types/chat';
import MessageList from '../components/MessageList';
import ChatInput from '../components/ChatInput';
import LoadingState from '../components/LoadingState';

export default function Home() {
  const dispatch = useAppDispatch();
  const { messages, status } = useAppSelector((state) => state.chat);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [serverStatus, setServerStatus] = useState<'checking' | 'connected' | 'disconnected'>('checking');

  // Check backend server connection status on mount
  useEffect(() => {
    const checkServerHealth = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/health');
        if (response.ok) {
          setServerStatus('connected');
        } else {
          setServerStatus('disconnected');
        }
      } catch (err) {
        setServerStatus('disconnected');
      }
    };
    checkServerHealth();
    // Poll health status every 15 seconds
    const interval = setInterval(checkServerHealth, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleSend = (text: string) => {
    if (status === 'loading') return;

    // Create user message
    const userMsg: Message = {
      id: Math.random().toString(36).substring(2, 9),
      role: 'user',
      content: text,
      createdAt: new Date().toISOString(),
    };

    // Add local message immediately
    dispatch(addLocalMessage(userMsg));

    // Send to backend thunk
    dispatch(sendMessage({ messageText: text, history: messages }));
  };

  const handleQuickTopic = (topic: string) => {
    handleSend(topic);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to clear your conversation history?')) {
      dispatch(clearMessages());
    }
  };

  const topics = [
    { name: 'Introduction', query: 'Hello Copilot!', icon: '👋' },
    { name: 'RAG Architectures', query: 'Explain RAG and Vector Databases', icon: '📚' },
    { name: 'AI Agents & MCP', query: 'What are AI Agents and Model Context Protocol (MCP)?', icon: '🤖' },
    { name: 'Prompt Engineering', query: 'What are Prompt Engineering best practices?', icon: '💡' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans">
      {/* Sidebar Panel */}
      <div
        className={`${
          isSidebarOpen ? 'w-80 border-r border-slate-900' : 'w-0'
        } transition-all duration-300 ease-in-out flex flex-col bg-slate-950/80 backdrop-blur-md overflow-hidden z-20`}
      >
        <div className="p-6 border-b border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <svg className="w-5 h-5 text-slate-950 font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-[15px] tracking-wide text-white">AI COPILOT</h1>
              <span className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase">Learning Hub</span>
            </div>
          </div>
        </div>

        {/* Sidebar Topics */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          <div>
            <span className="px-3 text-[10px] font-semibold text-slate-500 uppercase tracking-wider block mb-3">
              Quick Tutorials
            </span>
            <div className="space-y-1">
              {topics.map((t) => (
                <button
                  key={t.name}
                  onClick={() => handleQuickTopic(t.query)}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900/50 transition-all duration-200 flex items-center gap-3 text-sm group"
                >
                  <span className="text-base group-hover:scale-110 transition-transform">{t.icon}</span>
                  <span className="truncate">{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 border border-emerald-500/10 rounded-2xl bg-emerald-500/[0.02]">
            <h4 className="text-xs font-bold text-emerald-400 mb-1">Modern AI Engineering</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Click any quick tutorial topic above to send a prompt and learn about the core architectures of production AI applications.
            </p>
          </div>
        </div>

        <div className="p-4 border-t border-slate-900 bg-slate-950/50">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Server Status:</span>
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  serverStatus === 'connected'
                    ? 'bg-emerald-400 shadow-md shadow-emerald-400/50 animate-pulse'
                    : serverStatus === 'disconnected'
                    ? 'bg-rose-500 shadow-md shadow-rose-500/50'
                    : 'bg-amber-400 animate-pulse'
                }`}
              />
              <span className="capitalize font-medium text-slate-300">
                {serverStatus === 'checking' ? 'connecting...' : serverStatus}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="flex-1 flex flex-col min-w-0 bg-gradient-to-b from-slate-950 to-slate-900">
        {/* Header */}
        <header className="h-16 border-b border-slate-900 flex items-center justify-between px-6 bg-slate-950/40 backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900 transition-all"
              title="Toggle sidebar"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div>
              <h2 className="font-bold text-sm text-white tracking-wide">Customer Support Copilot</h2>
              <p className="text-[10px] text-emerald-400 font-medium">Active Session</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              disabled={messages.length === 0}
              className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold tracking-wide transition-all ${
                messages.length > 0
                  ? 'border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 hover:bg-rose-500/5 cursor-pointer'
                  : 'border-slate-900/50 text-slate-600 cursor-not-allowed'
              }`}
            >
              Clear Session
            </button>
          </div>
        </header>

        {/* Message Panel */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          <MessageList messages={messages} />

          {/* Typing Indicator */}
          {status === 'loading' && (
            <div className="px-4 sm:px-6 pb-6 max-w-3xl w-full mx-auto">
              <LoadingState />
            </div>
          )}
        </div>

        {/* Chat Input */}
        <ChatInput onSendMessage={handleSend} isLoading={status === 'loading'} />
      </div>
    </div>
  );
}
