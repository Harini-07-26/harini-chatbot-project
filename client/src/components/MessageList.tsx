'use client';

import React, { useEffect, useRef } from 'react';
import { Message } from '../types/chat';

interface MessageListProps {
  messages: Message[];
}

export default function MessageList({ messages }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Automatically scroll to the bottom when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // A simple, secure inline parser to render basic markdown elements in messages
  const renderContent = (content: string) => {
    const lines = content.split('\n');
    let insideCodeBlock = false;
    let codeBlockContent: string[] = [];

    return lines.map((line, index) => {
      // Toggle code blocks
      if (line.trim().startsWith('```')) {
        if (insideCodeBlock) {
          insideCodeBlock = false;
          const codeText = codeBlockContent.join('\n');
          codeBlockContent = [];
          return (
            <pre key={`code-${index}`} className="my-3 p-4 bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto font-mono text-sm text-emerald-400 select-all shadow-inner">
              <code>{codeText}</code>
            </pre>
          );
        } else {
          insideCodeBlock = true;
          return null;
        }
      }

      if (insideCodeBlock) {
        codeBlockContent.push(line);
        return null;
      }

      // Headers (e.g. ### Header)
      if (line.trim().startsWith('###')) {
        return (
          <h3 key={index} className="text-lg font-bold text-white mt-4 mb-2 tracking-wide flex items-center gap-2 border-b border-slate-800/50 pb-1">
            {parseInlineStyles(line.replace('###', '').trim())}
          </h3>
        );
      }

      // Headers (e.g. ** Header)
      if (line.trim().startsWith('**') && line.trim().endsWith('**')) {
        return (
          <h4 key={index} className="text-md font-semibold text-slate-200 mt-3 mb-1">
            {parseInlineStyles(line.replace(/\*\*/g, '').trim())}
          </h4>
        );
      }

      // Bullet points
      if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
        return (
          <ul key={index} className="list-disc pl-5 my-1 text-slate-300">
            <li className="leading-relaxed">
              {parseInlineStyles(line.substring(2).trim())}
            </li>
          </ul>
        );
      }

      // Standard text line
      if (line.trim() === '') {
        return <div key={index} className="h-2" />;
      }

      return (
        <p key={index} className="leading-relaxed text-slate-300 mb-2">
          {parseInlineStyles(line)}
        </p>
      );
    });
  };

  // Parse bold and inline code text
  const parseInlineStyles = (text: string) => {
    // Regex for bold (**text**) and inline code (`code`)
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);

    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-emerald-300">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={i} className="px-1.5 py-0.5 bg-slate-950 border border-slate-800 rounded font-mono text-xs text-rose-400">
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-8 max-w-lg mx-auto animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-teal-400/20 border border-emerald-500/30 flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/5">
          <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-white mb-2 tracking-tight">AI Engineering Copilot</h2>
        <p className="text-slate-400 text-sm leading-relaxed">
          Welcome! Ask any question about modern AI Engineering, including RAG architectures, Agentic execution loops, or Prompt Engineering.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
      <div className="max-w-3xl mx-auto space-y-6">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-4 items-start animate-fade-in ${
                isUser ? 'flex-row-reverse ml-auto' : 'mr-auto'
              } max-w-[85%] sm:max-w-[80%]`}
            >
              {/* Avatar */}
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center shadow-lg ${
                  isUser
                    ? 'bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-blue-500/20'
                    : 'bg-gradient-to-tr from-emerald-500 to-teal-400 shadow-emerald-500/20'
                }`}
              >
                {isUser ? (
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                )}
              </div>

              {/* Message Bubble */}
              <div
                className={`px-5 py-3.5 rounded-2xl shadow-xl backdrop-blur-md border ${
                  isUser
                    ? 'bg-indigo-600/25 border-indigo-500/30 text-slate-100 rounded-tr-none'
                    : 'bg-slate-900/50 border-slate-800/80 text-slate-200 rounded-tl-none'
                }`}
              >
                <div className="text-[15px]">{renderContent(msg.content)}</div>
                <div
                  className={`text-[10px] mt-2 select-none ${
                    isUser ? 'text-indigo-300/60 text-right' : 'text-slate-500'
                  }`}
                >
                  {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
