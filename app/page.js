"use client";
import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import Editor from '@monaco-editor/react';
import { buildStructuredHandoff } from '../lib/build-handoff';
import ProjectWork from './project-work';

const SvgIcon = ({ name, className = "w-3.5 h-3.5 inline-block shrink-0" }) => {
  switch (name) {
    case 'gear':
    case 'settings':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
      );
    case 'tech':
    case 'wrench':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      );
    case 'lock':
    case 'security':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      );
    case 'folder':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>
        </svg>
      );
    case 'file':
    case 'document':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
          <polyline points="14 2 14 8 20 8"/>
        </svg>
      );
    case 'coffee':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
          <line x1="6" x2="6" y1="2" y2="4"/>
          <line x1="10" x2="10" y1="2" y2="4"/>
          <line x1="14" x2="14" y1="2" y2="4"/>
        </svg>
      );
    case 'sun':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
        </svg>
      );
    case 'moon':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
        </svg>
      );
    case 'lightbulb':
    case 'idea':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .3 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>
          <path d="M9 18h6M10 22h4"/>
        </svg>
      );
    case 'warning':
    case 'alert':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
          <line x1="12" x2="12" y1="9" y2="13"/>
          <line x1="12" x2="12.01" y1="17" y2="17"/>
        </svg>
      );
    case 'plus':
    case 'diff':
    case 'add':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" x2="12" y1="5" y2="19"/>
          <line x1="5" x2="19" y1="12" y2="12"/>
        </svg>
      );
    case 'bug':
    case 'debug':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect width="8" height="14" x="8" y="5" rx="4"/>
          <path d="M12 2v3M12 19v3M8 12H2M22 12h-6M6 7l3 3M18 7l-3 3M6 17l3-3M18 17l-3-3"/>
        </svg>
      );
    case 'bolt':
    case 'lightning':
    case 'saas':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
        </svg>
      );
    case 'puzzle':
    case 'extension':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22v-4h3a2 2 0 0 0 2-2v-3h4v-3h-4V7a2 2 0 0 0-2-2h-3V1h-3v4H7a2 2 0 0 0-2 2v3H1v3h4v3a2 2 0 0 0 2 2h3v4z"/>
        </svg>
      );
    case 'phone':
    case 'mobile':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
          <line x1="12" x2="12.01" y1="18" y2="18"/>
        </svg>
      );
    case 'robot':
    case 'chatbot':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="10" rx="2"/>
          <circle cx="12" cy="5" r="2"/>
          <path d="M12 7v4M8 16h8M6 14h.01M18 14h.01"/>
        </svg>
      );
    case 'key':
    case 'oauth':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/>
        </svg>
      );
    case 'credit-card':
    case 'stripe':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="14" x="2" y="5" rx="2"/>
          <line x1="2" x2="22" y1="10" y2="10"/>
        </svg>
      );
    case 'chart':
    case 'csv':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" x2="18" y1="20" y2="10"/>
          <line x1="12" x2="12" y1="20" y2="4"/>
          <line x1="6" x2="6" y1="20" y2="14"/>
        </svg>
      );
    case 'ban':
    case 'error':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="4.93" x2="19.07" y1="4.93" y2="19.07"/>
        </svg>
      );
    case 'hourglass':
    case 'leak':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 2h14M5 22h14M19 2v4c0 1.38-1.13 2.5-2.5 3.5L12 14l-4.5-4.5C6.13 8.5 5 7.38 5 6V2zm0 20v-4c0-1.38-1.13-2.5-2.5-3.5L12 14l-4.5 4.5C6.13 15.5 5 16.62 5 18v4z"/>
        </svg>
      );
    case 'loop':
    case 'infinite':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m17 2 4 4-4 4"/>
          <path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/>
          <path d="M21 13v1a4 4 0 0 1-4 4H3"/>
        </svg>
      );
    case 'palette':
    case 'theme':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.7255 3.09032 17.1962 4.85857 19C5.38577 19.5228 5.48512 20.3703 5.09341 21C4.7017 21.6297 3.8217 21.8488 3.192 21.4571C1.8217 20.6053 1 19.1415 1 17.5C1 15.567 2.567 14 4.5 14H6V11C6 7.68629 8.68629 5 12 5C15.3137 5 18 7.68629 18 11V14H19.5C21.433 14 23 15.567 23 17.5C23 19.1415 22.1783 20.6053 20.808 21.4571C20.1783 21.8488 19.2983 21.6297 18.9066 21C18.5149 20.3703 18.6142 19.5228 18.9066 21C18.5149 20.3703 18.6142 19.5228 19.1414 19C20.9097 17.1962 22 14.7255 22 12M12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20Z"/>
          <circle cx="7.5" cy="10.5" r="1"/>
          <circle cx="11.5" cy="7.5" r="1"/>
          <circle cx="16.5" cy="9.5" r="1"/>
        </svg>
      );
    case 'wind':
    case 'tailwind':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>
        </svg>
      );
    case 'broom':
    case 'clean':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 3 3 18M21 6l-3-3M19 8l-3-3M17 10l-3-3M15 12l-3-3M13 14l-3-3M11 16l-3-3M6.5 15.5l3 3M8.5 17.5l-2 2a2 2 0 0 1-2.83 0l-.34-.34a2 2 0 0 1 0-2.83l2-2"/>
        </svg>
      );
    case 'reset':
    case 'refresh':
      return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
          <path d="M16 3h5v5"/>
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
          <path d="M8 21H3v-5"/>
        </svg>
      );
    default:
      return null;
  }
};

const STARTER_BLUEPRINTS = {
  new_app: [
    { label: "Web SaaS App", icon: "saas", prompt: "I want to build a modern Web SaaS dashboard app with Stripe payments and authentication." },
    { label: "Chrome Extension", icon: "extension", prompt: "I want to create a lightweight Chrome Extension that summarizes web page text using AI." },
    { label: "Habit Tracker", icon: "mobile", prompt: "I want to develop a mobile-friendly habit tracking app with offline local persistence." },
    { label: "PDF Chatbot", icon: "chatbot", prompt: "I want to build a custom PDF Chatbot where users upload documents and ask questions." }
  ],
  add_feature: [
    { label: "Add OAuth Login", icon: "oauth", prompt: "I want to add NextAuth Google OAuth login support to my existing React project." },
    { label: "Integrate Stripe", icon: "stripe", prompt: "I want to implement Stripe Checkout billing redirect sessions inside my payment router." },
    { label: "Markdown Editor", icon: "document", prompt: "I want to add a rich markdown text editor component with code preview highlighting." },
    { label: "Export to CSV", icon: "csv", prompt: "I want to implement a data export utility that converts tables to CSV/Excel reports." }
  ],
  solve_problem: [
    { label: "API Error 500", icon: "error", prompt: "My Next.js API route returns an internal server 500 error when receiving database requests. Help me debug it." },
    { label: "Hydration Mismatch", icon: "extension", prompt: "I am getting a React Hydration Mismatch error inside my Next.js client component layout. How do I fix it??" },
    { label: "Memory Leak", icon: "leak", prompt: "My long-running Node background server keeps increasing in memory consumption. Help me trace the leak." },
    { label: "Infinite Loop", icon: "infinite", prompt: "My React useEffect hook is causing an infinite state update loop when fetching remote datasets." }
  ],
  refactor_redesign: [
    { label: "Obsidian Void Theme", icon: "theme", prompt: "Help me refactor my app styles to implement an Obsidian Void deep space layout theme with thin glass borders." },
    { label: "Convert to Tailwind", icon: "tailwind", prompt: "I want to migrate my old CSS modules style layout sheets to modern utility Tailwind classes." },
    { label: "Mobile UX Audit", icon: "mobile", prompt: "My layout shifts and overflows on mobile viewports. Help me audit and optimize it for clean mobile grids." },
    { label: "Clean UI Layout", icon: "clean", prompt: "Help me refactor my dense sidebar components to use clean hover groups and lucide SVG icons." }
  ]
};

const PROVIDER_MODELS = {
  google: [
    { id: 'gemini-3.6-flash', name: 'Gemini 3.6 Flash' },
    { id: 'gemini-3.5-flash', name: 'Gemini 3.5 Flash' },
    { id: 'gemini-3.1-flash-lite', name: 'Gemini 3.1 Flash Lite' }
  ],
  anthropic: [
    { id: 'claude-3-5-sonnet-latest', name: 'Claude 3.5 Sonnet' },
    { id: 'claude-3-5-haiku-latest', name: 'Claude 3.5 Haiku' }
  ],
  openai: [
    { id: 'gpt-4o', name: 'GPT-4o' },
    { id: 'gpt-4o-mini', name: 'GPT-4o Mini' }
  ],
  groq: [
    { id: 'llama-3.3-70b-versatile', name: 'Llama 3.3 70B' },
    { id: 'mixtral-8x7b-32768', name: 'Mixtral 8x7B' }
  ],
  deepseek: [
    { id: 'deepseek-chat', name: 'DeepSeek V3' },
    { id: 'deepseek-reasoner', name: 'DeepSeek R1 (Reasoner)' }
  ],
  grok: [
    { id: 'grok-2-latest', name: 'Grok 2' }
  ],
  kimi: [
    { id: 'kimi-k2.5', name: 'Kimi K2.5' }
  ],
  mistral: [
    { id: 'codestral-latest', name: 'Codestral' },
    { id: 'mistral-large-latest', name: 'Mistral Large' }
  ],
  together: [
    { id: 'Qwen/Qwen2.5-72B-Instruct-Turbo', name: 'Qwen 2.5 72B' },
    { id: 'meta-llama/Llama-3.3-70B-Instruct-Turbo', name: 'Llama 3.3 70B' }
  ],
  perplexity: [
    { id: 'llama-3.1-sonar-large-128k-online', name: 'Sonar Large Online' }
  ],
  openrouter: [
    { id: 'openai/gpt-4o-mini', name: 'GPT-4o Mini via OpenRouter' },
    { id: 'anthropic/claude-3.5-sonnet', name: 'Claude 3.5 Sonnet via OpenRouter' },
    { id: 'google/gemini-2.5-flash', name: 'Gemini 2.5 Flash via OpenRouter' },
    { id: 'deepseek/deepseek-chat', name: 'DeepSeek Chat via OpenRouter' },
    { id: 'meta-llama/llama-3.3-70b-instruct', name: 'Llama 3.3 70B via OpenRouter' }
  ],
  ollama: [
    { id: 'qwen2.5-coder:32b', name: 'Qwen 2.5 Coder 32b' },
    { id: 'llama3.2', name: 'Llama 3.2' }
  ]
};

import { 
  parseCodebaseFiles, 
  cleanMarkdownForDisplay, 
  buildFileTree, 
  validateFileTags 
} from '../lib/prompt-helpers';
const FileNode = ({ node, onSelectFile, selectedFile, openFolders, toggleFolder }) => {
  const isFolder = node.isFolder;
  const isOpen = !!openFolders[node.path];

  if (isFolder) {
    return (
      <div className="pl-2.5">
        <button
          onClick={() => toggleFolder(node.path)}
          className="flex items-center gap-1.5 py-1 text-xs text-zinc-400 hover:text-white transition w-full text-left font-mono cursor-pointer"
        >
          <span className="text-[9px] text-zinc-500">{isOpen ? '▼' : '▶'}</span>
          <span className="flex items-center gap-1.5">
            <SvgIcon name="folder" className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <span>{node.name}</span>
          </span>
        </button>
        {isOpen && (
          <div className="border-l border-zinc-800 ml-1.5 pl-1.5 space-y-0.5">
            {Object.values(node.children).map((child) => (
              <FileNode
                key={child.path}
                node={child}
                onSelectFile={onSelectFile}
                selectedFile={selectedFile}
                openFolders={openFolders}
                toggleFolder={toggleFolder}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  const active = selectedFile === node.path;
  return (
    <button
      onClick={() => onSelectFile(node.path)}
      className={`flex items-center gap-1.5 py-1 pl-4 text-xs font-mono transition w-full text-left rounded-lg truncate cursor-pointer ${
        active 
          ? 'bg-emerald-500/10 text-emerald-400 font-semibold' 
          : 'text-zinc-500 hover:text-zinc-300'
      }`}
    >
      <span className="flex items-center gap-1.5 truncate">
        <SvgIcon name="file" className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
        <span>{node.name}</span>
      </span>
    </button>
  );
};


const TECH_OPTIONS = [
  { id: 'nextjs', label: 'Next.js App Router', desc: 'React framework using App Router, Server Components, and Server Actions.' },
  { id: 'vite', label: 'Vite React SPA', desc: 'Fast client-side React single-page application setup.' },
  { id: 'supabase', label: 'Supabase Backend', desc: 'PostgreSQL database, real-time sync, auth, and Row Level Security (RLS).' },
  { id: 'prisma', label: 'Prisma ORM', desc: 'Type-safe database client and auto-generated migration schema.' },
  { id: 'postgres', label: 'PostgreSQL Database', desc: 'Robust relational database design with indexes and relational constraints.' },
  { id: 'sqlite', label: 'SQLite DB File', desc: 'Simple local file-based database, perfect for offline or low-traffic sites.' },
  { id: 'tailwind', label: 'Tailwind CSS', desc: 'Utility-first styling utility with full layout responsive constraints.' },
  { id: 'shadcn', label: 'shadcn/ui Components', desc: 'Accessible Radix-based Tailwind primitives for modern layout structures.' }
];


const analyzePromptQuality = (promptText, mode, detail, agent, stack, dbRequirement) => {
  if (!promptText) return null;
  
  const hasRules = promptText.toLowerCase().includes('execution rules') || promptText.toLowerCase().includes('agent execution');
  const hasScope = promptText.toLowerCase().includes('current task') || promptText.toLowerCase().includes('out of scope');
  const hasDb = promptText.toLowerCase().includes('database') || promptText.toLowerCase().includes('schema') || promptText.toLowerCase().includes('relation');
  const hasSecurity = promptText.toLowerCase().includes('security') || promptText.toLowerCase().includes('rule') || promptText.toLowerCase().includes('rls');
  const hasVerification = promptText.toLowerCase().includes('verification') || promptText.toLowerCase().includes('test') || promptText.toLowerCase().includes('npm') || promptText.toLowerCase().includes('flutter');

  const grades = {
    architecture: detail === 'compact' ? 'Good' : 'Excellent',
    scope: hasScope && hasRules ? 'Excellent' : hasScope ? 'Good' : 'Fair',
    database: dbRequirement === 'none' ? 'Not Applicable' : (hasDb ? 'Excellent' : 'Fair'),
    security: dbRequirement === 'none' ? 'Not Applicable' : (hasSecurity ? 'Excellent' : 'Fair'),
    token: detail === 'compact' ? 'Excellent' : detail === 'balanced' ? 'Good' : 'Fair',
    verification: hasVerification ? 'Excellent' : 'Fair',
  };

  const words = promptText.split(/\s+/).length;
  const tokens = Math.round(words * 1.3);

  let recommendation = '';
  if (mode === 'new_project') {
    recommendation = 'Recommended for: Initial project setup scaffolding.';
  } else if (mode === 'existing_project') {
    recommendation = 'Recommended for: Continuing development on existing repos.';
  } else if (mode === 'feature') {
    recommendation = 'Recommended for: Adding single isolated codebase features.';
  } else if (mode === 'bug_fix') {
    recommendation = 'Recommended for: Debugging error logs and targeted patching.';
  } else if (mode === 'ui_improvement') {
    recommendation = 'Recommended for: Restyling layout and accessibility tuneups.';
  } else {
    recommendation = 'Recommended for: Refactoring code blocks and folder restructuring.';
  }

  return {
    grades,
    tokenEstimate: tokens,
    recommendation
  };
};

const getLanguageFromFilename = (filename) => {
  if (!filename) return 'javascript';
  const ext = filename.split('.').pop() || '';
  const mapping = {
    js: 'javascript',
    jsx: 'javascript',
    ts: 'typescript',
    tsx: 'typescript',
    json: 'json',
    html: 'html',
    css: 'css',
    py: 'python',
    dart: 'dart',
    prisma: 'prisma',
    sql: 'sql',
    md: 'markdown',
    yaml: 'yaml',
    yml: 'yaml',
    sh: 'shell',
    bash: 'shell',
  };
  return mapping[ext.toLowerCase()] || 'javascript';
};

const updateFileContentInPrompt = (promptText, filePath, newCode) => {
  if (!promptText || !filePath) return promptText;
  const escapedPath = filePath.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
  const regex = new RegExp(`(<file\\s+path="${escapedPath}"[^>]*>)([\\s\\S]*?)(<\\/file>)`, 'gi');
  return promptText.replace(regex, `$1\n${newCode}\n$3`);
};

const getFollowUpPrompts = (mode, appName, selectedStack) => {
  const stackLabel = selectedStack && selectedStack.length > 0 ? selectedStack.join(' and ') : 'the established stack';
  
  return [
    {
      title: '⏭️ Next Phase / Continue Prompt',
      prompt: `Continue to the next implementation phase of ${appName || 'our project'} using the established specification.

1. Inspect the existing repository and files first to align with the current implementation progress.
2. Implement the next sequential features described in the roadmap.
3. Reuse existing layout files, components, and schema integrations.
4. Do not start implementing future roadmap phases ahead of schedule.
5. Verify functionality by running appropriate test commands.
6. Keep the final response short, listing only implemented files and changes.`
    },
    {
      title: '➕ Feature Addition Prompt',
      prompt: `I want to add a new feature to the existing codebase of ${appName || 'our app'}.

Target Feature Description:
[Describe your feature here]

Execution Rules:
1. Identify and inspect files that are likely to be affected by this feature.
2. Follow the existing architectural patterns (${stackLabel}) and styling conventions.
3. Re-use existing utility functions or UI components instead of duplicating them.
4. Avoid any refactoring of unrelated working systems.
5. Provide a minimal clean set of files added or modified.`
    },
    {
      title: '🐞 Bug Fix / Troubleshooting Prompt',
      prompt: `I encountered an issue/error in ${appName || 'our app'}.

Stack trace / Bug behavior:
[Paste error log or description here]

Steps to fix:
1. Locate the file and code lines where the error is triggered.
2. Perform a diagnostic review to find the root cause.
3. Apply a targeted, surgical patch to fix the error.
4. Do not perform any style adjustments or write unrelated modifications.
5. Run checks to verify the fix works and does not introduce regressions.`
    },
    {
      title: '🎨 UI & Style Polish Prompt',
      prompt: `Polish the UI style or styling tokens of [specify component or route].

Redesign Target:
[Specify style changes, design variables, or dark/light modifications]

Constraints:
1. Target only visual styling, spacing, and CSS/Tailwind classes.
2. Do not modify backend API endpoints, database schemas, or routing logic.
3. Ensure the responsive behavior holds on mobile/tablet viewports.
4. Verify accessibility contrast meets proper standards.`
    }
  ];
};


const STUDIO_AGENTS = [
  { id: 'atlas', name: 'Atlas', role: 'Project Lead', accent: 'emerald', summary: 'Keeps the team focused and turns discussion into decisions.' },
  { id: 'mira', name: 'Mira', role: 'Product Strategist', accent: 'violet', summary: 'Protects the user problem, scope, and product value.' },
  { id: 'kai', name: 'Kai', role: 'Technical Architect', accent: 'sky', summary: 'Owns architecture, trade-offs, and implementation sequencing.' },
  { id: 'noor', name: 'Noor', role: 'Critical Reviewer', accent: 'amber', summary: 'Challenges assumptions, risks, and missing edge cases.' },
];

const PROVIDER_LABELS = {
  google: 'Google Gemini',
  anthropic: 'Anthropic Claude',
  openai: 'OpenAI',
  groq: 'Groq',
  deepseek: 'DeepSeek',
  grok: 'xAI Grok',
  kimi: 'Moonshot AI (Kimi)',
  mistral: 'Mistral AI',
  together: 'Together AI',
  perplexity: 'Perplexity',
  openrouter: 'OpenRouter',
  ollama: 'Ollama (Local)',
};

const DECISION_STARTERS = [
  { label: 'Stress-test my idea', prompt: 'Stress-test this product idea. What assumptions are weakest, and what should I validate first?' },
  { label: 'Choose between two stacks', prompt: 'Help me choose between two technical approaches. Compare cost, speed, risk, and future maintenance.' },
  { label: 'Cut my MVP scope', prompt: 'Help me cut this idea into a focused MVP. What should be deliberately left out of version one?' },
  { label: 'What could go wrong?', prompt: 'What could go wrong with this plan? Challenge its assumptions, risks, and edge cases.' },
];

const agentInstruction = (agent) => {
  if (!agent) return '';
  return `You are ${agent.name}, the ${agent.role} in an AI product team. ${agent.summary} Speak from this role, refer to concrete trade-offs, and end with the single most useful next question or action. You are one participant in a project room; do not claim to have completed work you have not done.`;
};

export default function VibeHatchWizard() {
  // Theme state
  const [theme, setTheme] = useState('dark');
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [activeAgentId, setActiveAgentId] = useState('atlas');
  const [decisions, setDecisions] = useState([]);
  const [projectContext, setProjectContext] = useState('');
  const [roleAssignments, setRoleAssignments] = useState({
    atlas: { provider: 'google', modelId: 'gemini-3.6-flash' },
    mira: { provider: 'google', modelId: 'gemini-3.6-flash' },
    kai: { provider: 'google', modelId: 'gemini-3.6-flash' },
    noor: { provider: 'google', modelId: 'gemini-3.6-flash' },
  });

  // Conversational chatbot states
  const [conversation, setConversation] = useState([
    { role: 'assistant', content: "Hi! I'm the Vibe Hatch Chatbot. I will interview you about your app idea, collect your requirements, and compile them into a highly optimized prompt template. What kind of application are we building?" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCouncilLoading, setIsCouncilLoading] = useState(false);
  
  // Prompt compilation states
  const [isCompiling, setIsCompiling] = useState(false);
  const [versions, setVersions] = useState([]);
  const [currentVersionIdx, setCurrentVersionIdx] = useState(-1);
  const [refinementInput, setRefinementInput] = useState('');

  // Settings & Rate Limiting states
  const [provider, setProvider] = useState('google');
  const [modelId, setModelId] = useState('gemini-3.6-flash');
  const [customKeys, setCustomKeys] = useState({});
  const [liveModels, setLiveModels] = useState({});
  const [isFetchingModels, setIsFetchingModels] = useState(false);
  const [modelsStatus, setModelsStatus] = useState('');
  const [tempKeyInput, setTempKeyInput] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [settingsView, setSettingsView] = useState('connection');
  const [sessionsLeft, setSessionsLeft] = useState(1);
  const [isLimitModalOpen, setIsLimitModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [handoffCopied, setHandoffCopied] = useState(false);
  const [outputFormat, setOutputFormat] = useState('standard');
  const [promptMode, setPromptMode] = useState('new_project');
  const [promptDetail, setPromptDetail] = useState('balanced');
  const [agentType, setAgentType] = useState('generic');

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Project rooms — each keeps its own conversation and compiled plans.
  const [folders, setFolders] = useState(["My first project"]);
  const [activeFolder, setActiveFolder] = useState("My first project");
  const [folderChats, setFolderChats] = useState({
    "My first project": [
      { role: 'assistant', content: "Welcome to your project room. Share the outcome you want to build, and the team will help you plan it." }
    ]
  });
  const [folderVersions, setFolderVersions] = useState({
    "My first project": []
  });
  const [folderVersionIdx, setFolderVersionIdx] = useState({
    "My first project": -1
  });

  // Multi-Intent states
  const [intentMode, setIntentMode] = useState('new_app');
  const [intentChats, setIntentChats] = useState({
    new_app: [
      { role: 'assistant', content: "Hi! I'm the Vibe Hatch Chatbot. I will interview you about your app idea, collect your requirements, and compile them into a highly optimized prompt template. What kind of application are we building?" }
    ],
    add_feature: [
      { role: 'assistant', content: "Hi! Let's outline feature changes for your codebase. What tech stack are you using, and what changes are we making?" }
    ],
    solve_problem: [
      { role: 'assistant', content: "Hi! Let's troubleshoot code errors. Describe the problem, paste the error logs or trace, and mention your stack." }
    ],
    refactor_redesign: [
      { role: 'assistant', content: "Hi! Let's refactor your app structure or redesign its theme layout. What styling guidelines or cleanup goals do you have?" }
    ]
  });
  const [intentVersions, setIntentVersions] = useState({
    new_app: [],
    add_feature: [],
    solve_problem: [],
    refactor_redesign: []
  });
  const [intentVersionIdx, setIntentVersionIdx] = useState({
    new_app: -1,
    add_feature: -1,
    solve_problem: -1,
    refactor_redesign: -1
  });

  const [selectedStack, setSelectedStack] = useState([]);
  const [runRedTeam, setRunRedTeam] = useState(false);
  const [isStackDrawerOpen, setIsStackDrawerOpen] = useState(false);

  // Prompt execution parameter states
  const [temperature, setTemperature] = useState(0.2);
  const [maxTokens, setMaxTokens] = useState(4000);
  const [systemNudge, setSystemNudge] = useState("");
  const [isParamsOpen, setIsParamsOpen] = useState(false);
  const [byokRequestsToday, setByokRequestsToday] = useState(0);
  const [byokSafetyBudget, setByokSafetyBudget] = useState(50);
  const [byokTokensToday, setByokTokensToday] = useState(0);
  const [byokTokenBudget, setByokTokenBudget] = useState(100000);
  const [lastResponseTokens, setLastResponseTokens] = useState(null);

  // UI state: Collapsible Prompt Preview Panel
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [activePreviewTab, setActivePreviewTab] = useState('spec');
  const [selectedFile, setSelectedFile] = useState(null);
  const [openFolders, setOpenFolders] = useState({});

  // Time-of-day greeting
  const [greeting, setGreeting] = useState("Good morning");

  const messagesEndRef = useRef(null);

  // Determine local greeting
  useEffect(() => {
    const hr = new Date().getHours();
    if (hr < 12) setGreeting("Good morning");
    else if (hr < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  useEffect(() => {
    const savedAssignments = localStorage.getItem('vibe_hatch_role_assignments');
    if (!savedAssignments) return;
    try {
      setRoleAssignments((current) => ({ ...current, ...JSON.parse(savedAssignments) }));
    } catch {
      localStorage.removeItem('vibe_hatch_role_assignments');
    }
  }, []);

  useEffect(() => {
    const savedDecisions = localStorage.getItem(`vibe_hatch_decisions_${encodeURIComponent(activeFolder)}`);
    if (!savedDecisions) { setDecisions([]); return; }
    try {
      const parsed = JSON.parse(savedDecisions);
      setDecisions(Array.isArray(parsed) ? parsed : []);
    } catch {
      setDecisions([]);
    }
  }, [activeFolder]);

  const activeAgent = STUDIO_AGENTS.find((agent) => agent.id === activeAgentId) || STUDIO_AGENTS[0];
  // Live-fetched provider models when available; built-in presets are only a fallback.
  const effectiveModels = (providerId) => (liveModels[providerId]?.length ? liveModels[providerId] : (PROVIDER_MODELS[providerId] || []));
  const activeRoleAssignment = roleAssignments[activeAgent.id] || { provider, modelId };
  const activeRoleProvider = activeRoleAssignment.provider || provider;
  const activeRoleModelId = activeRoleAssignment.modelId || modelId;
  const hasConnectedRole = STUDIO_AGENTS.some((agent) => {
    const assignment = roleAssignments[agent.id];
    return assignment?.provider === 'ollama' || Boolean(customKeys[assignment?.provider]);
  });
  const getRoleModelLabel = (agentId) => {
    const assignment = roleAssignments[agentId];
    const model = effectiveModels(assignment?.provider).find((item) => item.id === assignment?.modelId);
    return model?.name || assignment?.modelId || 'Not assigned';
  };
  const studioNudge = [systemNudge, agentInstruction(activeAgent), projectContext].filter(Boolean).join('\n\n');

  const recordDecision = () => {
    const title = window.prompt('What decision did the team make?');
    if (!title?.trim()) return;
    const nextDecision = {
      id: `${Date.now()}`,
      title: title.trim(),
      owner: activeAgent.name,
      createdAt: new Date().toLocaleDateString(),
    };
    setDecisions((current) => {
      const updated = [nextDecision, ...current].slice(0, 8);
      localStorage.setItem(`vibe_hatch_decisions_${encodeURIComponent(activeFolder)}`, JSON.stringify(updated));
      return updated;
    });
    setIsPreviewOpen(true);
  };

  const toggleFolder = (folderPath) => {
    setOpenFolders(prev => ({ ...prev, [folderPath]: !prev[folderPath] }));
  };

  const switchIntent = (targetMode) => {
    // Save current active state
    setIntentChats(prev => ({ ...prev, [intentMode]: conversation }));
    setIntentVersions(prev => ({ ...prev, [intentMode]: versions }));
    setIntentVersionIdx(prev => ({ ...prev, [intentMode]: currentVersionIdx }));
    
    // Switch active mode
    setIntentMode(targetMode);
    
    // Load active mode state
    setConversation(intentChats[targetMode] || []);
    setVersions(intentVersions[targetMode] || []);
    setCurrentVersionIdx(intentVersionIdx[targetMode] ?? -1);
  };

  // Theme & API key sync
  useEffect(() => {
    const loadedKeys = {};
    const providersList = ['google', 'anthropic', 'openai', 'groq', 'deepseek', 'grok', 'kimi', 'mistral', 'together', 'perplexity', 'openrouter', 'ollama'];
    providersList.forEach(p => {
      const key = localStorage.getItem(`vibe_hatch_key_${p}`);
      if (key) loadedKeys[p] = key;
    });

    // Migrate old single custom api key to google if present
    const legacyKey = localStorage.getItem('vibe_hatch_custom_api_key');
    if (legacyKey && !loadedKeys.google) {
      loadedKeys.google = legacyKey;
      localStorage.setItem('vibe_hatch_key_google', legacyKey);
    }

    setCustomKeys(loadedKeys);

    const cachedModels = {};
    providersList.forEach(p => {
      try {
        const cached = JSON.parse(localStorage.getItem(`vibe_hatch_models_${p}`) || 'null');
        if (cached?.models?.length) cachedModels[p] = cached.models;
      } catch {}
    });
    if (Object.keys(cachedModels).length) setLiveModels(cachedModels);

    const savedProvider = localStorage.getItem('vibe_hatch_provider') || 'google';
    setProvider(savedProvider);
    
    const savedModelId = localStorage.getItem('vibe_hatch_model_id') || 'gemini-3.6-flash';
    setModelId(savedModelId);

    if (loadedKeys[savedProvider]) {
      setTempKeyInput(loadedKeys[savedProvider]);
    } else {
      setTempKeyInput('');
    }

    const savedTheme = localStorage.getItem('vibe_hatch_theme') || 'dark';
    setTheme(savedTheme);

    const savedPromptMode = localStorage.getItem('vibe_hatch_prompt_mode') || 'new_project';
    setPromptMode(savedPromptMode);
    
    const savedPromptDetail = localStorage.getItem('vibe_hatch_prompt_detail') || 'balanced';
    setPromptDetail(savedPromptDetail);
    
    const savedAgentType = localStorage.getItem('vibe_hatch_agent_type') || 'generic';
    setAgentType(savedAgentType);
  }, []);

  // Check rate limit and safety budgets on load
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const storedLimit = localStorage.getItem('vibe_hatch_limit');
    if (storedLimit) {
      const { date, used } = JSON.parse(storedLimit);
      if (date === today && used >= 1) {
        setSessionsLeft(0);
      } else if (date !== today) {
        localStorage.setItem('vibe_hatch_limit', JSON.stringify({ date: today, used: 0 }));
        setSessionsLeft(1);
      }
    } else {
      localStorage.setItem('vibe_hatch_limit', JSON.stringify({ date: today, used: 0 }));
    }

    // BYOK safety budgets check
    const savedBudget = localStorage.getItem('vibe_hatch_byok_budget');
    if (savedBudget) {
      setByokSafetyBudget(parseInt(savedBudget));
    }

    const savedTokenBudget = localStorage.getItem('vibe_hatch_byok_token_budget');
    if (savedTokenBudget) {
      setByokTokenBudget(parseInt(savedTokenBudget));
    } else {
      localStorage.setItem('vibe_hatch_byok_token_budget', '100000');
    }

    const storedUsage = localStorage.getItem('vibe_hatch_byok_usage');
    if (storedUsage) {
      const { date, count } = JSON.parse(storedUsage);
      if (date === today) {
        setByokRequestsToday(count);
      } else {
        localStorage.setItem('vibe_hatch_byok_usage', JSON.stringify({ date: today, count: 0 }));
        setByokRequestsToday(0);
      }
    } else {
      localStorage.setItem('vibe_hatch_byok_usage', JSON.stringify({ date: today, count: 0 }));
    }

    const storedTokenUsage = localStorage.getItem('vibe_hatch_byok_token_usage');
    if (storedTokenUsage) {
      const { date, count } = JSON.parse(storedTokenUsage);
      if (date === today) {
        setByokTokensToday(count);
      } else {
        localStorage.setItem('vibe_hatch_byok_token_usage', JSON.stringify({ date: today, count: 0 }));
        setByokTokensToday(0);
      }
    } else {
      localStorage.setItem('vibe_hatch_byok_token_usage', JSON.stringify({ date: today, count: 0 }));
    }
  }, []);

  // Auto-scroll chat window
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation, isLoading]);

  const switchFolder = (targetFolder) => {
    // Save current active state
    setFolderChats(prev => ({ ...prev, [activeFolder]: conversation }));
    setFolderVersions(prev => ({ ...prev, [activeFolder]: versions }));
    setFolderVersionIdx(prev => ({ ...prev, [activeFolder]: currentVersionIdx }));

    // Load selected folder
    setActiveFolder(targetFolder);
    setConversation(folderChats[targetFolder] || [
      { role: 'assistant', content: `Welcome to ${targetFolder}. Tell the team what outcome you want to build.` }
    ]);
    setVersions(folderVersions[targetFolder] || []);
    setCurrentVersionIdx(folderVersionIdx[targetFolder] ?? -1);
  };

  const handleAddFolder = () => {
    const name = prompt("Name your new project:");
    if (name && name.trim()) {
      const folderName = name.trim();
      if (!folders.includes(folderName)) {
        setFolders(prev => [...prev, folderName]);
        setFolderChats(prev => ({
          ...prev,
          [folderName]: [
            { role: 'assistant', content: `Welcome to ${folderName}. Tell the team what outcome you want to build.` }
          ]
        }));
        setFolderVersions(prev => ({
          ...prev,
          [folderName]: []
        }));
        setFolderVersionIdx(prev => ({
          ...prev,
          [folderName]: -1
        }));
      }
    }
  };

  const renameActiveProject = () => {
    const name = window.prompt('Rename project:', activeFolder);
    const projectName = name?.trim();
    if (!projectName || projectName === activeFolder || folders.includes(projectName)) return;
    const previousName = activeFolder;
    const previousWork = localStorage.getItem(`vibe_hatch_work_${encodeURIComponent(previousName)}`);
    if (previousWork) localStorage.setItem(`vibe_hatch_work_${encodeURIComponent(projectName)}`, previousWork);
    localStorage.setItem(`vibe_hatch_decisions_${encodeURIComponent(projectName)}`, JSON.stringify(decisions));
    setFolders((current) => current.map((folder) => folder === previousName ? projectName : folder));
    setFolderChats((current) => ({ ...current, [projectName]: current[previousName], [previousName]: undefined }));
    setFolderVersions((current) => ({ ...current, [projectName]: current[previousName], [previousName]: undefined }));
    setFolderVersionIdx((current) => ({ ...current, [projectName]: current[previousName], [previousName]: undefined }));
    setActiveFolder(projectName);
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('vibe_hatch_theme', nextTheme);
  };

  const fetchLiveModels = async (targetProvider, explicitKey) => {
    const apiKey = explicitKey ?? (targetProvider === provider
      ? (tempKeyInput.trim() || customKeys[targetProvider] || null)
      : (customKeys[targetProvider] || null));
    setIsFetchingModels(true);
    setModelsStatus(`Loading live ${targetProvider} models…`);
    try {
      const res = await fetch('/api/models', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: targetProvider, apiKey }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not load models.');
      setLiveModels((current) => {
        const updated = { ...current, [targetProvider]: data.models };
        try {
          localStorage.setItem(`vibe_hatch_models_${targetProvider}`, JSON.stringify({ fetchedAt: Date.now(), models: data.models }));
        } catch {}
        return updated;
      });
      setModelsStatus(`Loaded ${data.models.length} live ${targetProvider} models.`);
      return data.models;
    } catch (err) {
      setModelsStatus(err.message);
      return null;
    } finally {
      setIsFetchingModels(false);
    }
  };

  const handleSaveKey = (e) => {
    e.preventDefault();
    const trimmedInput = tempKeyInput.trim();
    const updatedKeys = { ...customKeys };

    if (trimmedInput === '') {
      delete updatedKeys[provider];
      localStorage.removeItem(`vibe_hatch_key_${provider}`);
    } else {
      updatedKeys[provider] = trimmedInput;
      localStorage.setItem(`vibe_hatch_key_${provider}`, trimmedInput);
    }

    localStorage.setItem('vibe_hatch_provider', provider);
    localStorage.setItem('vibe_hatch_model_id', modelId);

    setCustomKeys(updatedKeys);
    if (trimmedInput) fetchLiveModels(provider, trimmedInput);
    setIsModalOpen(false);
  };

  // Heuristic tracker status
  const getRequirementStatus = () => {
    const allText = conversation.map(m => m.content.toLowerCase()).join(' ');
    const userMessages = conversation.filter(m => m.role === 'user');
    return {
      idea: userMessages.length >= 1,
      platform: /\b(web|mobile|extension|desktop|bot|api|platform|ios|android|chrome|discord|slack|telegram)\b/i.test(allText),
      features: userMessages.length >= 2 || /\b(feature|features|requirement|requirements|function|functionality|logic|do|action|stripe|auth|login)\b/i.test(allText),
      tech: /\b(next|react|native|expo|tailwind|css|typescript|rust|tauri|python|node|fastapi|express|js|ts|html)\b/i.test(allText),
      storage: /\b(db|database|supabase|postgres|sql|sqlite|localstorage|indexeddb|persist|storage|vector|rag|cloud|save|memory)\b/i.test(allText)
    };
  };

  const reqStatus = getRequirementStatus();
  const readyToHatch = reqStatus.idea && reqStatus.platform;
  const isAiReady = conversation.length > 1 && conversation[conversation.length - 1].content.includes('[READY_TO_HATCH]');

  const handleSendMessage = async (e, directText = null) => {
    if (e) e.preventDefault();
    const promptText = directText || chatInput;
    if (!promptText.trim() || isLoading) return;
    if (activeRoleProvider !== 'ollama' && !customKeys[activeRoleProvider]) {
      setErrorMessage(`${activeAgent.name}'s assigned provider needs an API key. Update it in API Configuration → Team roles.`);
      setIsModalOpen(true);
      return;
    }

    setErrorMessage('');
    const updatedConversation = [...conversation, { role: 'user', content: promptText }];
    setConversation(updatedConversation);
    setChatInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: updatedConversation,
          provider: activeRoleProvider,
          modelId: activeRoleModelId,
          customApiKey: customKeys[activeRoleProvider] || null,
          temperature,
          maxTokens,
          systemNudge: studioNudge,
          intentMode,
          selectedStack,
          runRedTeam
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to get chat response.');

      setConversation(prev => [...prev, { role: 'assistant', agentId: activeAgent.id, provider: activeRoleProvider, modelId: activeRoleModelId, content: data.result }]);
      
      if (data.usage) {
        const totalUsed = data.usage.totalTokens || 0;
        setLastResponseTokens(totalUsed);
        
        if (customKeys[activeRoleProvider]) {
          const today = new Date().toISOString().split('T')[0];
          const nextTokens = byokTokensToday + totalUsed;
          setByokTokensToday(nextTokens);
          localStorage.setItem('vibe_hatch_byok_token_usage', JSON.stringify({ date: today, count: nextTokens }));
        }
      }

      if (customKeys[activeRoleProvider]) {
        const today = new Date().toISOString().split('T')[0];
        const nextCount = byokRequestsToday + 1;
        setByokRequestsToday(nextCount);
        localStorage.setItem('vibe_hatch_byok_usage', JSON.stringify({ date: today, count: nextCount }));
      }
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCouncilRound = async () => {
    const question = chatInput.trim();
    if (!question || isCouncilLoading) return;
    const participants = STUDIO_AGENTS.map((agent) => {
      const assignment = roleAssignments[agent.id] || {};
      return { roleId: agent.id, provider: assignment.provider, modelId: assignment.modelId, apiKey: customKeys[assignment.provider] || null };
    }).filter((participant) => participant.provider === 'ollama' || participant.apiKey);

    if (!participants.length) {
      setErrorMessage('Connect at least one assigned provider before starting a council round.');
      setIsModalOpen(true);
      return;
    }

    setErrorMessage('');
    setIsCouncilLoading(true);
    setChatInput('');
    const founderMessage = { role: 'user', content: question };
    setConversation((current) => [...current, founderMessage]);
    try {
      const response = await fetch('/api/council', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, participants, context: [{ role: 'user', content: projectContext }, ...conversation.slice(-5)] }),
      });
      if (!response.ok) {
        const failure = await response.json();
        throw new Error(failure.error || 'Council round failed.');
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let data = null;
      const acceptEvent = (line) => {
        if (!line.trim()) return;
        const event = JSON.parse(line);
        if (event.type === 'reply') {
          const reply = event.reply;
          setConversation((current) => [...current, { role: 'assistant', agentId: reply.roleId, provider: reply.provider, modelId: reply.modelId, councilRound: event.round, content: reply.content }]);
        }
        if (event.type === 'complete') data = event.data;
        if (event.type === 'error') throw new Error(event.error);
      };
      while (true) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const lines = buffer.split('\n');
        buffer = lines.pop();
        lines.forEach(acceptEvent);
        if (done) break;
      }
      acceptEvent(buffer);
      if (!data) throw new Error('Council connection ended early. Completed replies are preserved.');
      if (data.error) throw new Error(data.error);
      const independentReplies = data.rounds?.independent || data.replies || [];
      const crossExaminationReplies = data.rounds?.crossExamination || [];
      const councilMessages = [];
      if (data.summary) {
        const summarizer = data.summarizer || {};
        councilMessages.push({ role: 'assistant', agentId: summarizer.roleId || 'atlas', provider: summarizer.provider || roleAssignments.atlas?.provider, modelId: summarizer.modelId || roleAssignments.atlas?.modelId, isSummary: true, content: data.summary });
      }
      setConversation((current) => [...current, ...councilMessages]);
      setActiveAgentId('atlas');
      setIsPreviewOpen(true);
      const failureNotes = [];
      if (Array.isArray(data.failures) && data.failures.length) {
        failureNotes.push(`${data.failures.map((failure) => failure.name || failure.roleId).join(', ')} could not respond and were skipped.`);
      }
      if (!data.summary) failureNotes.push('The council summary could not be generated.');
      if (failureNotes.length) setErrorMessage(failureNotes.join(' '));
    } catch (error) {
      setErrorMessage(error.message);
      setChatInput(question);
    } finally {
      setIsCouncilLoading(false);
    }
  };

  const handleHatchPrompt = async () => {
    if (conversation.filter(m => m.role === 'user').length === 0) {
      setErrorMessage("Please type some ideas to get started first!");
      return;
    }

    if (!customKeys[provider] && sessionsLeft <= 0) {
      setIsLimitModalOpen(true);
      return;
    }

    setIsCompiling(true);
    setErrorMessage('');
    setIsPreviewOpen(true); // Open compiler preview panel automatically

    try {
      const res = await fetch('/api/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          promptMode,
          promptDetail,
          agentType,
          conversation,
          outputFormat,
          provider,
          modelId,
          customApiKey: customKeys[provider] || null,
          temperature,
          maxTokens,
          systemNudge: studioNudge,
          intentMode,
          selectedStack,
          runRedTeam
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to compile prompt template.');

      const newSpec = data.result;
      const newVersions = [...versions, newSpec];
      setVersions(newVersions);
      setCurrentVersionIdx(newVersions.length - 1);

      if (data.usage) {
        const totalUsed = data.usage.totalTokens || 0;
        setLastResponseTokens(totalUsed);
        
        if (customKeys[provider]) {
          const today = new Date().toISOString().split('T')[0];
          const nextTokens = byokTokensToday + totalUsed;
          setByokTokensToday(nextTokens);
          localStorage.setItem('vibe_hatch_byok_token_usage', JSON.stringify({ date: today, count: nextTokens }));
        }
      }

      if (!customKeys[provider]) {
        const today = new Date().toISOString().split('T')[0];
        localStorage.setItem('vibe_hatch_limit', JSON.stringify({ date: today, used: 1 }));
        setSessionsLeft(0);
      } else {
        const today = new Date().toISOString().split('T')[0];
        const nextCount = byokRequestsToday + 1;
        setByokRequestsToday(nextCount);
        localStorage.setItem('vibe_hatch_byok_usage', JSON.stringify({ date: today, count: nextCount }));
      }

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: theme === 'dark' ? ['#ffffff', '#afea93', '#64748b'] : ['#0f172a', '#afea93', '#3b82f6']
      });
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setIsCompiling(false);
    }
  };

  const handleRefinePrompt = async (e) => {
    if (e) e.preventDefault();
    if (!refinementInput.trim() || isCompiling) return;

    setIsCompiling(true);
    setErrorMessage('');

    const refinementInstruction = `Refine the compiled prompt: ${refinementInput}`;
    const updatedConversation = [...conversation, { role: 'user', content: refinementInstruction }];
    setConversation(updatedConversation);
    setRefinementInput('');

    try {
      const res = await fetch('/api/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          promptMode,
          promptDetail,
          agentType,
          conversation: updatedConversation,
          outputFormat,
          provider,
          modelId,
          customApiKey: customKeys[provider] || null,
          temperature,
          maxTokens,
          systemNudge: studioNudge,
          intentMode,
          selectedStack,
          runRedTeam
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to refine prompt.');

      const newSpec = data.result;
      const newVersions = [...versions, newSpec];
      setVersions(newVersions);
      setCurrentVersionIdx(newVersions.length - 1);

      if (data.usage) {
        const totalUsed = data.usage.totalTokens || 0;
        setLastResponseTokens(totalUsed);
        
        if (customKeys[provider]) {
          const today = new Date().toISOString().split('T')[0];
          const nextTokens = byokTokensToday + totalUsed;
          setByokTokensToday(nextTokens);
          localStorage.setItem('vibe_hatch_byok_token_usage', JSON.stringify({ date: today, count: nextTokens }));
        }
      }

      if (customKeys[provider]) {
        const today = new Date().toISOString().split('T')[0];
        const nextCount = byokRequestsToday + 1;
        setByokRequestsToday(nextCount);
        localStorage.setItem('vibe_hatch_byok_usage', JSON.stringify({ date: today, count: nextCount }));
      }
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setIsCompiling(false);
    }
  };

  const calculateTokenStats = (text) => {
    if (!text) return { compiled: 0, saved: 0, dollars: "0.00" };
    const compiledTokens = Math.round(text.length / 4);
    const saved = Math.round(compiledTokens * 2.8 + 300);
    const dollars = (saved / 1000 * 0.015).toFixed(2);
    return { compiled: compiledTokens, saved, dollars };
  };

  const getActiveModelLabel = () => {
    const list = effectiveModels(provider);
    const match = list.find(m => m.id === modelId);
    if (match) return match.name;
    for (const key in PROVIDER_MODELS) {
      const found = effectiveModels(key).find(m => m.id === modelId);
      if (found) return found.name;
    }
    return modelId;
  };

  const getApiKeyLink = () => {
    const links = {
      google: "https://aistudio.google.com/app/apikey",
      anthropic: "https://console.anthropic.com/settings/keys",
      openai: "https://platform.openai.com/api-keys",
      groq: "https://console.groq.com/keys",
      deepseek: "https://platform.deepseek.com/api_keys",
      grok: "https://console.x.ai",
      kimi: "https://platform.moonshot.cn/console/api-keys",
      mistral: "https://console.mistral.ai/api-keys",
      together: "https://api.together.ai/settings/api-keys",
      perplexity: "https://www.perplexity.ai/settings/api",
      openrouter: "https://openrouter.ai/settings/keys",
      ollama: "https://ollama.com"
    };
    return links[provider] || "#";
  };

  const currentPromptContent = versions[currentVersionIdx] || '';
  const stats = calculateTokenStats(currentPromptContent);

  const copyToClipboard = () => {
    if (!currentPromptContent) return;
    navigator.clipboard.writeText(currentPromptContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadMarkdown = () => {
    if (!currentPromptContent) return;
    const blob = new Blob([currentPromptContent], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vibe-hatch-${outputFormat === 'cursorrules' ? 'rules' : 'prompt'}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const buildOpenCodeHandoff = () => {
    const latestDecision = decisions[0]?.title || 'Clarify the first project decision from the team discussion.';
    const recentDiscussion = conversation.slice(-6).map((message) => {
      const speaker = message.role === 'user' ? 'Founder' : (STUDIO_AGENTS.find((agent) => agent.id === message.agentId)?.name || 'Team');
      return `- ${speaker}: ${message.content}`;
    }).join('\n');
    return `# OpenCode implementation handoff\n\n## Project\n${activeFolder}\n\n## Current decision\n${latestDecision}\n\n## Relevant discussion\n${recentDiscussion || '- No discussion recorded yet.'}\n\n## Your task\n1. Inspect the repository before making changes.\n2. Identify the smallest clean implementation that advances the current decision.\n3. Preserve existing patterns and avoid unrelated refactors.\n4. Implement the change with appropriate validation and error handling.\n5. Run the relevant checks and report their actual results.\n\n## Acceptance criteria\n- The implementation directly addresses the current decision.\n- Existing behavior remains intact unless deliberately changed.\n- Verification commands and any manual checks are reported.\n\n## Response format\nImplemented:\n- ...\n\nFiles changed:\n- ...\n\nVerification:\n- ...\n\nOpen questions:\n- ...\n`;
  };

  const copyOpenCodeHandoff = async () => {
    try {
      await navigator.clipboard.writeText(buildStructuredHandoff(activeFolder, decisions, conversation, projectContext));
      setHandoffCopied(true);
      setTimeout(() => setHandoffCopied(false), 2000);
    } catch {
      setErrorMessage('Clipboard copy was blocked by the browser. Use “Download task (.md)” instead.');
    }
  };

  const downloadOpenCodeHandoff = () => {
    const blob = new Blob([buildStructuredHandoff(activeFolder, decisions, conversation, projectContext)], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeFolder.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-opencode-task.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Check if chat is fresh/empty (only assistant greeting)
  const isChatFresh = conversation.length <= 1;

  return (
    <div
      className={`h-[100dvh] overflow-hidden flex relative transition-colors duration-500 selection:bg-emerald-500/30 selection:text-emerald-500 ${
        theme === 'light' ? 'light-mode bg-white text-slate-900' : 'bg-[#121214] text-zinc-100'
      }`}
    >
      {/* 1. LEFT SIDEBAR */}
      <aside
        className={`border-r flex flex-col justify-start overflow-y-auto overscroll-contain shrink-0 transition-all duration-300 ease-in-out fixed md:static inset-y-0 left-0 z-40 h-[100dvh] ${
          isSidebarOpen 
            ? 'w-[280px] p-4 opacity-100 translate-x-0' 
            : 'w-0 p-0 opacity-0 overflow-hidden border-r-0 -translate-x-full md:translate-x-0 md:flex'
        }`}
        style={{ backgroundColor: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}
      >
        <div className="shrink-0">
          {/* Sidebar Top: active project */}
          <div className="flex items-center gap-2 mb-6">
            <button
              onClick={renameActiveProject}
              className="flex-1 min-w-0 p-2.5 rounded-xl border text-left cursor-pointer hover:brightness-110 transition"
              style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)', color: 'var(--text-main)' }}
              title="Rename project"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">✦</span>
                <span className="min-w-0">
                  <span className="block text-[9px] font-mono uppercase tracking-wider text-[var(--text-dim)]">Project room</span>
                  <span className="block text-xs font-black tracking-tight truncate">{activeFolder}</span>
                </span>
              </div>
            </button>
            
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="p-2.5 rounded-xl border flex items-center justify-center text-zinc-400 hover:text-white transition cursor-pointer hover:bg-[var(--choice-hover)] shrink-0"
              style={{ borderColor: 'var(--input-border)', backgroundColor: 'var(--choice-bg)' }}
              title="Collapse Sidebar"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer border-l-2 border-emerald-500" style={{ backgroundColor: 'var(--choice-hover)', color: 'var(--text-main)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span>Team room</span>
            </button>
            <button onClick={() => setIsModalOpen(true)} className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-white/[0.04] transition-all cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
              <span>API Configuration</span>
            </button>
          </nav>

          {/* AI Studio team room */}
          <section className="mt-7 rounded-xl border p-3" style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}>
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <p className="text-[9px] uppercase font-mono tracking-wider font-bold text-emerald-500">AI Studio</p>
                <p className="text-[11px] font-semibold text-[var(--text-main)]">Your project council</p>
              </div>
              <span className="text-[9px] font-mono text-[var(--text-dim)]">{STUDIO_AGENTS.length} roles</span>
            </div>

            <div className="space-y-1.5">
              {STUDIO_AGENTS.map((agent) => {
                const isActive = activeAgentId === agent.id;
                return (
                  <button
                    key={agent.id}
                    type="button"
                    onClick={() => setActiveAgentId(agent.id)}
                    className={`w-full flex items-center gap-2 rounded-lg px-2 py-2 text-left transition cursor-pointer border ${
                      isActive ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-transparent hover:bg-white/[0.04]'
                    }`}
                    title={agent.summary}
                  >
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-black ${
                      agent.accent === 'violet' ? 'bg-violet-500/20 text-violet-300' :
                      agent.accent === 'sky' ? 'bg-sky-500/20 text-sky-300' :
                      agent.accent === 'amber' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'
                    }`}>{agent.name.slice(0, 1)}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11px] font-semibold text-[var(--text-main)]">{agent.name}</span>
                      <span className="block truncate text-[9px] text-[var(--text-dim)]">{agent.role} · {getRoleModelLabel(agent.id)}</span>
                    </span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(175,234,147,0.9)]" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 border-t pt-3" style={{ borderColor: 'var(--input-border)' }}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9px] font-mono text-[var(--text-dim)]">{decisions.length} saved decision{decisions.length === 1 ? '' : 's'}</span>
                <button type="button" onClick={recordDecision} className="text-[10px] font-semibold text-emerald-400 hover:text-emerald-300 cursor-pointer">+ Record</button>
              </div>
              {decisions[0] && <p className="mt-1.5 truncate text-[10px] text-[var(--text-muted)]" title={decisions[0].title}>Latest: {decisions[0].title}</p>}
            </div>
          </section>

          {/* Project list */}
          <div className="mt-8 space-y-2">
            <div className="flex items-center justify-between px-2">
              <span className="text-[9px] uppercase font-mono tracking-wider font-bold block text-[var(--text-dim)]">Projects</span>
              <button 
                onClick={handleAddFolder} 
                className="text-xs text-zinc-550 hover:text-emerald-500 hover:scale-110 transition cursor-pointer font-bold" 
                title="New project"
              >
                +
              </button>
            </div>
            <div className="space-y-1 pl-1">
              {folders.map((folder) => (
                <button 
                  key={folder} 
                  onClick={() => switchFolder(folder)}
                  className={`w-full text-left text-xs py-1.5 px-2 rounded-lg cursor-pointer truncate flex items-center gap-2 transition-all ${
                    activeFolder === folder 
                      ? 'bg-[var(--choice-hover)] text-[var(--text-main)] font-semibold border-l-2 border-emerald-500 pl-1.5' 
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-white/[0.02] pl-2'
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={activeFolder === folder ? "text-emerald-400" : "text-zinc-500"}><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/></svg>
                  <span className="truncate">{folder}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Bottom */}
        <div className="mt-auto shrink-0 space-y-3 pt-4 border-t" style={{ borderColor: 'var(--glass-border)' }}>
          {customKeys[provider] ? (
            <div className="p-2.5 rounded-lg border text-[10px] font-mono leading-relaxed text-left space-y-2" style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)', color: 'var(--text-muted)' }}>
              <div>
                <div className="flex items-center justify-between mb-1 text-[9px]">
                  <span>Request Budget</span>
                  <span className={`font-bold ${
                    byokRequestsToday >= byokSafetyBudget ? 'text-rose-500 font-black' :
                    byokRequestsToday >= byokSafetyBudget * 0.8 ? 'text-amber-500' :
                    'text-emerald-500'
                  }`}>{byokRequestsToday}/{byokSafetyBudget} req</span>
                </div>
                <div className="w-full bg-zinc-800 rounded-full h-[3px]">
                  <div 
                    className={`h-[3px] rounded-full transition-all duration-300 ${
                      byokRequestsToday >= byokSafetyBudget ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)] animate-pulse' :
                      byokRequestsToday >= byokSafetyBudget * 0.8 ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]' :
                      'bg-emerald-500'
                    }`} 
                    style={{ width: `${Math.min(100, (byokRequestsToday / byokSafetyBudget) * 100)}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1 text-[9px]">
                  <span>Token Budget</span>
                  <span className={`font-bold ${
                    byokTokensToday >= byokTokenBudget ? 'text-rose-500 font-black' :
                    byokTokensToday >= byokTokenBudget * 0.8 ? 'text-amber-500' :
                    'text-emerald-500'
                  }`}>{byokTokensToday.toLocaleString()}/{byokTokenBudget.toLocaleString()}</span>
                </div>
                <div className="w-full bg-zinc-800 rounded-full h-[3px]">
                  <div 
                    className={`h-[3px] rounded-full transition-all duration-300 ${
                      byokTokensToday >= byokTokenBudget ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)] animate-pulse' :
                      byokTokensToday >= byokTokenBudget * 0.8 ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]' :
                      'bg-emerald-500'
                    }`} 
                    style={{ width: `${Math.min(100, (byokTokensToday / byokTokenBudget) * 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-2.5 rounded-lg border text-[10px] font-mono leading-relaxed text-left space-y-1.5" style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)', color: 'var(--text-muted)' }}>
              <div className="flex items-center justify-between mb-1 text-[9px]">
                <span>Free Tier Quota</span>
                <span className="text-emerald-500 font-bold">{sessionsLeft}/1</span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-[3px]">
                <div className="bg-emerald-500 h-[3px] rounded-full animate-pulse" style={{ width: sessionsLeft > 0 ? '100%' : '0%' }}></div>
              </div>
            </div>
          )}

          {/* Theme toggler row */}
          <button
            onClick={toggleTheme}
            className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition cursor-pointer hover:bg-white/[0.04]"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>Appearance</span>
            <span className="text-[10px] flex items-center gap-1.5 text-[var(--text-main)] font-semibold">
              <SvgIcon name={theme === 'dark' ? 'sun' : 'moon'} className="w-3 h-3 shrink-0" />
              <span>{theme === 'dark' ? 'Opal' : 'Void'}</span>
            </span>
          </button>

          {/* Creator Portfolio & Buy Me a Coffee Links */}
          <div className="space-y-2 pt-2.5 border-t text-[10px]" style={{ borderColor: 'var(--glass-border)' }}>
            <a
              href="https://chickengor.github.io/jimmy_wong/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between font-mono hover:text-emerald-400 transition-colors group cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="truncate">By <strong className="font-semibold" style={{ color: 'var(--text-main)' }}>ChickenRice Studio</strong></span>
              <span className="text-[9px] opacity-40 group-hover:opacity-100 transition-opacity">↗</span>
            </a>

            <a
              href="https://buymeacoffee.com/crdevstudio"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition-all duration-200 bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500 hover:text-black hover:shadow-[0_0_12px_rgba(245,158,11,0.4)] cursor-pointer w-full justify-center text-[10px]"
            >
              <SvgIcon name="coffee" className="w-3.5 h-3.5 shrink-0" />
              <span>Buy me a coffee</span>
            </a>
          </div>

          <span className="text-[9px] block text-center mt-1" style={{ color: 'var(--text-dim)' }}>
            © 2026 ChickenRice Studio
          </span>
        </div>
      </aside>

      {/* 2. MAIN CENTERED CHAT COLUMN */}
      <main className="flex-1 flex flex-col min-w-0 bg-[var(--bg-main)] relative h-[100dvh] overflow-hidden">
        
        {/* Sidebar Expand trigger (shows floating when sidebar is collapsed) */}
        {!isSidebarOpen && (
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="absolute top-4 left-4 p-2.5 rounded-xl border flex items-center justify-center text-zinc-400 hover:text-white transition cursor-pointer hover:bg-[var(--choice-hover)] shadow-md z-30"
            style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}
            title="Expand Sidebar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        )}
        
        {/* Warning banner, tabs and controls wrapper */}
        <div className="pt-4 px-4 flex flex-col items-center gap-3 shrink-0">
          {/* Warning banner centered at top */}
          {isBannerVisible && (
            <div className={`px-4 py-1 rounded-full text-[10px] font-sans flex items-center justify-between gap-3 shadow-sm max-w-lg shrink-0 border select-none transition-all ${
              theme === 'dark' 
                ? 'bg-[#afea93] text-black border-transparent font-medium shadow-emerald-500/5' 
                : 'bg-[#e2f4da] text-[#1f2d1a] border-[#afea93]/40 font-medium'
            }`}>
              <div className="flex items-center gap-1.5 py-0.5">
                <span className="text-[12px] font-bold">ⓘ</span>
                <span className="truncate">Vibe Hatch AI can make mistakes. Check important info.</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`text-[10px] ${theme === 'dark' ? 'text-black/35' : 'text-[#1f2d1a]/30'}`}>|</span>
                <button 
                  onClick={() => setIsBannerVisible(false)}
                  className="hover:scale-110 active:scale-95 transition cursor-pointer text-[10px] p-0.5"
                >
                  ✕
                </button>
              </div>
            </div>
          )}

          <div className="max-w-3xl w-full flex items-center justify-between px-1 text-[10px]">
            <div className="flex items-center gap-2 text-[var(--text-muted)]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_9px_rgba(175,234,147,0.8)]" />
              <span className="font-mono uppercase tracking-wider">{activeFolder}</span>
              <span className="text-[var(--text-dim)]">/ Team room</span>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setIsPreviewOpen((open) => !open)} className="rounded-full border px-2.5 py-1 font-mono text-[9px] text-[var(--text-muted)] hover:border-emerald-500/40 hover:text-emerald-400 transition cursor-pointer" style={{ borderColor: 'var(--input-border)' }}>
                Board{decisions.length ? ` · ${decisions.length}` : ''}
              </button>
              <button onClick={() => setIsStackDrawerOpen(true)} className="text-[var(--text-muted)] hover:text-emerald-400 transition cursor-pointer">Room settings</button>
            </div>
          </div>

          {/* Dynamic Intent Selector Tabs */}
          <div className="hidden flex items-center gap-1 p-1 rounded-xl border text-[10px] shadow-sm max-w-md w-full justify-between h-9" style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}>
            {[
              { id: 'new_app', name: 'Build App', icon: 'saas', desc: 'Create app specifications from scratch' },
              { id: 'add_feature', name: 'Add Feature', icon: 'plus', desc: 'Iterate or insert new code patterns' },
              { id: 'solve_problem', name: 'Solve Bug', icon: 'debug', desc: 'Troubleshoot and write code fixes' },
              { id: 'refactor_redesign', name: 'Redesign UI', icon: 'palette', desc: 'Refactor layout style sheets' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => switchIntent(tab.id)}
                className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                  intentMode === tab.id 
                    ? 'bg-emerald-500 text-slate-950 font-black shadow-sm' 
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-emerald-500/5'
                }`}
                title={tab.desc}
              >
                <SvgIcon name={tab.icon} className={`w-3 h-3 shrink-0 ${intentMode === tab.id ? 'text-slate-950' : 'text-[var(--text-muted)] group-hover:text-[var(--text-main)]'}`} />
                <span>{tab.name}</span>
              </button>
            ))}
          </div>

          {/* Advanced Settings trigger row */}
          <div className="hidden max-w-md w-full items-center justify-between text-[10px] px-1.5 shrink-0 select-none">
            <button 
              onClick={() => setIsStackDrawerOpen(true)}
              className="flex items-center gap-1.5 hover:text-emerald-400 text-zinc-400 font-semibold cursor-pointer select-none py-1.5"
            >
              <span className="flex items-center gap-1.5">
                <SvgIcon name="settings" className="w-3.5 h-3.5 shrink-0" />
                <span>Advanced Settings</span>
              </span>
              {(selectedStack.length > 0 || runRedTeam) && (
                <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold ml-1">
                  {selectedStack.length > 0 ? `${selectedStack.length} stack` : ''}
                  {selectedStack.length > 0 && runRedTeam ? ' + ' : ''}
                  {runRedTeam ? 'audit' : ''}
                </span>
              )}
              <svg xmlns="http://www.w3.org/2000/svg" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-zinc-500" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>

            {(selectedStack.length > 0 || runRedTeam) && (
              <button
                onClick={() => {
                  setSelectedStack([]);
                  setRunRedTeam(false);
                }}
                className="text-zinc-500 hover:text-rose-400 transition cursor-pointer select-none font-medium flex items-center gap-1 py-1.5"
                title="Reset all settings to default"
              >
                <span className="flex items-center gap-1">
                  <SvgIcon name="reset" className="w-3 h-3 shrink-0" />
                  <span>Reset All</span>
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Dynamic center workspace */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 md:px-8 py-6 flex flex-col min-h-0">
          {errorMessage && (
            <div role="alert" className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              <span>{errorMessage}</span>
              <button type="button" onClick={() => setErrorMessage('')} className="shrink-0 cursor-pointer font-bold" aria-label="Dismiss error">✕</button>
            </div>
          )}
          {isChatFresh ? (
            <div className="max-w-3xl w-full mx-auto text-left space-y-6 mt-[7vh] mb-auto animate-fade-in">
              <div className="rounded-2xl border p-5 md:p-6" style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}>
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 font-sans font-black">{activeAgent.name.slice(0, 1)}</span>
                  {activeAgent.name} is leading this session
                </div>
                <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-main)]">
                  What should the team help decide?
                </h2>
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-[var(--text-muted)]">
                  Bring a product idea, a technical trade-off, or a problem. Your AI team will turn it into a clear next move.
                </p>
              </div>

              <div className="flex items-center justify-between rounded-xl border px-3 py-2 text-[10px]" style={{ borderColor: 'var(--input-border)', backgroundColor: 'var(--input-bg)' }}>
                <span className="text-[var(--text-muted)]">Ask the whole council for independent views, cross-examination, and one decision.</span>
                <button type="button" onClick={hasConnectedRole ? handleCouncilRound : () => { setSettingsView('connection'); setIsModalOpen(true); }} disabled={hasConnectedRole && (!chatInput.trim() || isCouncilLoading)} className="ml-3 shrink-0 rounded-lg bg-emerald-500 px-2.5 py-1.5 font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer">
                  {isCouncilLoading ? 'Consulting…' : hasConnectedRole ? `Ask council · up to ${2 * STUDIO_AGENTS.filter((agent) => roleAssignments[agent.id]?.provider === 'ollama' || customKeys[roleAssignments[agent.id]?.provider]).length + 1} requests` : 'Connect a provider'}
                </button>
              </div>

              {!hasConnectedRole && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-[10px] text-amber-200">
                  <span className="font-semibold">First step:</span> connect a provider key, then assign its model to a team role. Your key stays in this browser.
                </div>
              )}

              {/* Centered chat bar */}
              {lastResponseTokens !== null && (
                <div className="w-full text-[10px] text-zinc-500 font-mono flex items-center justify-between px-2 py-0.5 select-none opacity-85">
                  <span>Token Efficiency Index</span>
                  <span>Last Response: <strong className="font-semibold text-emerald-555">{lastResponseTokens.toLocaleString()} tokens</strong></span>
                </div>
              )}
              <div 
                className="w-full border rounded-2xl p-3.5 shadow-sm transition-all text-left focus-within:ring-2 focus-within:ring-emerald-500/10 focus-within:border-emerald-500/40 focus-within:shadow-[0_0_12px_rgba(175,234,147,0.06)]"
                style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}
              >
                <textarea
                  className="w-full bg-transparent border-none outline-none text-xs text-[var(--text-main)] resize-none h-16 placeholder-zinc-400 pr-8"
                  placeholder="Start a discussion: “I want to build a local-first habit app for remote teams…”"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  disabled={isLoading}
                  autoFocus
                />
                <div 
                  className="flex items-center justify-between pt-2.5 border-t mt-2"
                  style={{ borderColor: 'var(--glass-border)' }}
                >
                  <div className="flex items-center gap-2">
                    <button 
                      type="button" 
                      onClick={() => setIsModalOpen(true)} 
                      className="p-1 rounded text-zinc-400 transition hover:text-[var(--text-main)] hover:bg-white/[0.04] flex items-center justify-center cursor-pointer" 
                      title="API Configuration"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setIsParamsOpen(true)}
                      className="p-1 rounded text-zinc-400 transition hover:text-[var(--text-main)] hover:bg-white/[0.04] flex items-center justify-center cursor-pointer" 
                      title="Prompt Parameters"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5 5 3Z"/><path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5Z"/></svg>
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-zinc-500 font-semibold select-none px-2 py-1 rounded-md" title={`New message goes to ${activeAgent.name} using ${getRoleModelLabel(activeAgent.id)}`}>
                      {activeAgent.name} · {getRoleModelLabel(activeAgent.id)}
                    </span>
                    <button
                      type="button"
                      disabled={isLoading || !chatInput.trim()}
                      onClick={handleSendMessage}
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-bold transition-all duration-150 cursor-pointer ${
                        isLoading || !chatInput.trim()
                          ? 'bg-emerald-500/20 text-zinc-600 cursor-not-allowed'
                          : 'bg-emerald-500 text-slate-950 hover:scale-[1.05] hover:brightness-110 active:scale-[0.96] shadow-sm'
                      }`}
                      title="Send Message"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="19" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Suggestion Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {DECISION_STARTERS.map((bp) => (
                  <button
                    key={bp.label}
                    onClick={() => setChatInput(bp.prompt)}
                    className="h-8 px-3.5 rounded-lg border text-[10px] transition-all duration-150 cursor-pointer flex items-center gap-1.5 hover:border-emerald-500/30 hover:bg-emerald-500/5 hover:text-emerald-400"
                    style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)', color: 'var(--text-muted)' }}
                  >
                    <span>{bp.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* CONVERSATION ACTIVE STATE: Scrollable Chatroom */
            <div className="max-w-2xl w-full mx-auto flex flex-col flex-1 min-h-0 justify-between">
              
              {/* Requirements Checklist Progress */}
              <div className="grid grid-cols-5 gap-1.5 p-2 rounded-xl mb-4 text-[9px] font-mono border shrink-0" style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)' }}>
                {Object.keys(reqStatus).map((key) => {
                  const val = reqStatus[key];
                  return (
                    <div key={key} className={`flex items-center gap-1 justify-center py-1 rounded transition-colors ${
                      val 
                        ? (theme === 'dark' ? 'text-emerald-400 bg-emerald-500/5' : 'text-emerald-700 bg-emerald-500/10')
                        : 'text-zinc-500'
                    }`}>
                      <span>{val ? '✓' : '○'}</span> <span className="truncate capitalize">{key}</span>
                    </div>
                  );
                })}
              </div>

              {/* Messages container */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-4 mb-4 scroll-smooth no-scrollbar">
                {conversation.map((msg, idx) => {
                  const messageAgent = STUDIO_AGENTS.find((agent) => agent.id === msg.agentId);
                  return (
                  <div
                    key={idx}
                    className={`flex gap-2.5 max-w-[85%] animate-fade-in ${
                      msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${messageAgent ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' : theme === 'dark' ? 'bg-white/5 border-white/10 text-zinc-300' : 'bg-slate-200 border-slate-300 text-slate-800'}`}>
                      {msg.role === 'user' ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      ) : messageAgent ? (
                        <span className="text-[10px] font-black">{messageAgent.name.slice(0, 1)}</span>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
                      )}
                    </div>
                    <div
                      className={`p-3 rounded-2xl text-xs leading-relaxed border ${
                        msg.role === 'user'
                          ? (theme === 'dark'
                              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                              : 'bg-emerald-100/80 text-emerald-950 border-emerald-300')
                          : (theme === 'dark'
                              ? 'bg-white/[0.03] text-zinc-300 border-white/[0.05]'
                              : 'bg-slate-100/90 text-slate-900 border-slate-300')
                      }`}
                    >
                      {messageAgent && <div className="mb-1 flex items-center gap-1.5 text-[9px] font-bold text-emerald-400"><span>{messageAgent.name}{msg.isSummary ? ' · Council decision' : msg.councilRound === 'cross' ? ' · Cross-examination' : msg.councilRound === 'initial' ? ' · Initial view' : ''}</span><span className="font-mono font-normal text-[var(--text-dim)]">{msg.provider} · {msg.modelId}</span></div>}
                      {msg.content.replace('[READY_TO_HATCH]', '')}
                      {msg.isSummary && (
                        <div className="mt-3 flex flex-wrap gap-2 border-t pt-2" style={{ borderColor: 'var(--input-border)' }}>
                          <button type="button" onClick={recordDecision} className="rounded-md bg-emerald-500 px-2 py-1 text-[9px] font-bold text-slate-950 transition hover:brightness-105 cursor-pointer">Record decision</button>
                          <button type="button" onClick={() => setIsPreviewOpen(true)} className="rounded-md border px-2 py-1 text-[9px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer" style={{ borderColor: 'var(--input-border)' }}>Open build handoff</button>
                        </div>
                      )}
                    </div>
                  </div>
                );
                })}
                {isLoading && (
                  <div className="flex gap-2.5 max-w-[80%] animate-pulse">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                      theme === 'dark' ? 'bg-white/5 border-white/10 text-zinc-300' : 'bg-slate-200 border-slate-300 text-slate-800'
                    }`}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
                    </div>
                    <div className={`p-3 rounded-2xl text-xs border flex items-center gap-1 ${
                      theme === 'dark'
                        ? 'bg-white/[0.03] text-zinc-500 border-white/[0.05]'
                        : 'bg-slate-100/90 text-slate-500 border-slate-300'
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]"></span>
                    </div>
                  </div>
                )}
                {isCouncilLoading && (
                  <div className="rounded-xl border p-3 animate-pulse" style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}>
                    <div className="mb-2 flex items-center justify-between text-[10px] font-semibold text-emerald-300"><span>Council is discussing your question</span><span className="font-mono text-[9px] text-[var(--text-dim)]">2 rounds + decision</span></div>
                    <div className="grid grid-cols-2 gap-2">
                      {STUDIO_AGENTS.filter((agent) => {
                        const assignment = roleAssignments[agent.id];
                        return assignment?.provider === 'ollama' || Boolean(customKeys[assignment?.provider]);
                      }).map((agent) => (
                        <div key={agent.id} className="flex items-center gap-2 rounded-lg border px-2 py-1.5 text-[10px]" style={{ borderColor: 'var(--input-border)' }}>
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(175,234,147,0.8)]" />
                          <span className="font-semibold text-[var(--text-main)]">{agent.name}</span>
                          <span className="ml-auto text-[9px] text-[var(--text-dim)]">reviewing</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input Area (Conversation Mode) */}
              <div className="space-y-2 pt-3 border-t shrink-0" style={{ borderColor: 'var(--input-border)' }}>
                {lastResponseTokens !== null && (
                  <div className="text-[10px] text-zinc-500 font-mono flex items-center justify-between px-2 py-0.5 select-none opacity-85">
                    <span>Token Efficiency Index</span>
                    <span>Last Response: <strong className="font-semibold text-emerald-550">{lastResponseTokens.toLocaleString()} tokens</strong></span>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 px-1">
                  {STUDIO_AGENTS.map((agent) => (
                    <button key={agent.id} type="button" onClick={() => setActiveAgentId(agent.id)} className={`rounded-full border px-2 py-1 text-[9px] transition cursor-pointer ${activeAgentId === agent.id ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300' : 'border-[var(--input-border)] text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}>
                      @{agent.name}
                    </button>
                  ))}
                  <button type="button" onClick={handleCouncilRound} disabled={!chatInput.trim() || isCouncilLoading} className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-1 text-[9px] text-violet-300 disabled:opacity-40 cursor-pointer">{isCouncilLoading ? 'Consulting…' : 'Ask council'}</button>
                </div>
                <div 
                  className="w-full border rounded-2xl p-2.5 shadow-sm transition-all text-left flex gap-2 items-center focus-within:ring-2 focus-within:ring-emerald-500/10 focus-within:border-emerald-500/40 focus-within:shadow-[0_0_12px_rgba(175,234,147,0.06)]"
                  style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}
                >
                  <input
                    type="text"
                    className="w-full bg-transparent border-none outline-none text-xs text-[var(--text-main)] placeholder-zinc-400 px-1 py-1"
                    placeholder={`Continue the discussion with ${activeAgent.name}...`}
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    disabled={isLoading}
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="max-w-44 truncate rounded-md border border-[var(--input-border)] px-2 py-1 text-[10px] font-mono text-[var(--text-muted)]" title={`Replying to ${activeAgent.name} using ${getRoleModelLabel(activeAgent.id)}`}>
                      {activeAgent.name} · {getRoleModelLabel(activeAgent.id)}
                    </span>
                    <button
                      type="button"
                      disabled={isLoading || !chatInput.trim()}
                      onClick={handleSendMessage}
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-bold transition-all duration-150 cursor-pointer shrink-0 ${
                        isLoading || !chatInput.trim()
                          ? 'bg-emerald-500/20 text-zinc-600 cursor-not-allowed'
                          : 'bg-emerald-500 text-slate-950 hover:scale-[1.05] hover:brightness-110 active:scale-[0.96] shadow-sm'
                      }`}
                      title="Send Message"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="19" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
                    </button>
                  </div>
                </div>

                {decisions.length > 0 && <div className="flex gap-2">
                  <button
                    onClick={handleHatchPrompt}
                    disabled={isCompiling}
                    className={`flex-1 py-2.5 rounded-xl font-bold transition text-xs cursor-pointer flex items-center justify-center ${
                      readyToHatch || isAiReady
                        ? 'bg-emerald-500 text-black border border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:brightness-105'
                        : 'bg-zinc-800 border border-zinc-700 text-zinc-500 cursor-not-allowed'
                    }`}
                  >
                    {isCompiling ? (
                      <span className="flex items-center justify-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-spin"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10c0 2-3 3-3 3"/></svg>
                        Gathering constraints...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.3 15.3a2.82 2.82 0 0 1 0 4c-1 1-2.5 1-3.5 0L2.3 3.8a2.82 2.82 0 0 1 0-4c1-1 2.5-1 3.5 0Z"/><path d="m5.6 7.2 1.4-1.4"/><path d="m7.2 10.4 1.4-1.4"/><path d="m10.4 12 1.4-1.4"/><path d="m12 15.2 1.4-1.4"/><path d="m15.2 16.8 1.4-1.4"/></svg>
                        Create build handoff
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => setIsPreviewOpen(prev => !prev)}
                    className="px-3 rounded-xl border text-xs font-semibold hover:bg-zinc-800 transition cursor-pointer"
                    style={{ borderColor: 'var(--input-border)', color: 'var(--text-main)' }}
                  >
                    {isPreviewOpen ? 'Hide Preview' : 'Show Preview'}
                  </button>
                </div>}
              </div>

            </div>
          )}

        </div>
      </main>

      {/* 3. COLLAPSIBLE RIGHT PREVIEW PANEL */}
      <section
        className={`border-l flex flex-col transition-all duration-300 ease-in-out fixed lg:static inset-y-0 right-0 z-30 h-full lg:h-screen shrink-0 relative ${
          isPreviewOpen 
            ? 'w-full sm:w-[400px] lg:w-[400px] opacity-100 translate-x-0' 
            : 'w-0 opacity-0 overflow-hidden border-l-0 translate-x-full lg:translate-x-0'
        }`}
        style={{ backgroundColor: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}
      >
        <div className="p-4 flex flex-col h-full overflow-y-auto justify-start">
          {/* Header Close button & Title */}
          <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b shrink-0" style={{ borderColor: 'var(--glass-border)' }}>
            <span className="text-xs font-bold text-[var(--text-main)] font-mono uppercase tracking-wider">Project work</span>
            <button
              onClick={() => setIsPreviewOpen(false)}
              className="p-1 rounded text-zinc-400 hover:text-white transition cursor-pointer hover:bg-[var(--choice-hover)] flex items-center justify-center"
              title="Close output"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
          
          <ProjectWork key={activeFolder} project={activeFolder} onContext={setProjectContext} />
          {versions.length === 0 && !isCompiling ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 my-auto select-none">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow border relative" style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}>
                <span className="text-xl">✦</span>
                <span className="absolute -bottom-1 -right-1 flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span></span>
              </div>
              <div className="space-y-1.5 mt-4">
                <h4 className="text-[12px] font-bold text-[var(--text-main)]">Your project is in discovery</h4>
                <p className="text-[10px] max-w-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Start with a decision. The team will turn the conversation into milestones, tasks, and implementation artifacts.
                </p>
              </div>

              {/* Project board starter cards */}
              <div className="w-full space-y-2 pt-6 text-left max-w-xs">
                <div className="text-[8px] uppercase font-mono tracking-wider text-[var(--text-dim)] font-semibold mb-2">Team workspace</div>
                {[
                  { title: 'Current milestone', desc: 'Discovery — define the first valuable outcome' },
                  { title: 'Decisions', desc: decisions.length ? `${decisions.length} decision${decisions.length === 1 ? '' : 's'} recorded` : 'No decisions recorded yet' },
                  { title: 'Next action', desc: `Ask ${activeAgent.name} to frame the first decision` },
                  { title: 'Artifacts', desc: 'Plans and build handoffs appear after the team agrees' }
                ].map((sec) => (
                  <div key={sec.title} className="p-2 border rounded-lg" style={{ borderColor: 'var(--glass-border)', backgroundColor: 'var(--choice-bg)' }}>
                    <div className="text-[9px] font-bold text-[var(--text-muted)] flex items-center gap-1.5">
                      <div className="w-1 h-1 rounded-full bg-[var(--text-dim)] opacity-40 shrink-0" />
                      <span>{sec.title}</span>
                    </div>
                    <div className="text-[8px] text-[var(--text-dim)] pl-2.5 mt-0.5">{sec.desc}</div>
                  </div>
                ))}
                {decisions.length > 0 && (
                  <div className="pt-2 space-y-1.5">
                    <button onClick={copyOpenCodeHandoff} className="w-full rounded-lg bg-emerald-500 px-3 py-2 text-[10px] font-bold text-slate-950 hover:brightness-105 transition cursor-pointer">
                      {handoffCopied ? 'Copied for OpenCode ✓' : 'Copy task for OpenCode'}
                    </button>
                    <button onClick={downloadOpenCodeHandoff} className="w-full rounded-lg border px-3 py-2 text-[10px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] transition cursor-pointer" style={{ borderColor: 'var(--input-border)' }}>
                      Download task (.md)
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Controls bar */}
              <div>
                <div className="flex flex-col gap-2 pb-3 border-b mb-3" style={{ borderColor: 'var(--glass-border)' }}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {/* View mode tabs */}
                    <div className="flex items-center gap-1 p-1 rounded-xl border text-[10px]" style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)' }}>
                      <button
                        onClick={() => setActivePreviewTab('spec')}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer select-none ${activePreviewTab === 'spec' ? 'tab-active' : 'tab-inactive'}`}
                      >
                        <span className="flex items-center gap-1">
                          <SvgIcon name="document" className="w-3 h-3 shrink-0" />
                          <span>Spec Sheet</span>
                        </span>
                      </button>
                      <button
                        onClick={() => {
                          setActivePreviewTab('workspace');
                          setSelectedFile(null);
                        }}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer select-none ${activePreviewTab === 'workspace' ? 'tab-active' : 'tab-inactive'}`}
                      >
                        <span className="flex items-center gap-1">
                          <SvgIcon name="folder" className="w-3 h-3 shrink-0" />
                          <span>File Explorer</span>
                        </span>
                      </button>
                    </div>

                    {/* Output format selectors (Only visible in Spec tab) */}
                    {activePreviewTab === 'spec' && (
                      <div className="flex items-center gap-1 p-1 rounded-xl border text-[10px]" style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)' }}>
                        <button
                          onClick={() => setOutputFormat('standard')}
                          className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer select-none ${outputFormat === 'standard' ? 'tab-active' : 'tab-inactive'}`}
                        >
                          Standard
                        </button>
                        <button
                          onClick={() => setOutputFormat('cursorrules')}
                          className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer select-none ${outputFormat === 'cursorrules' ? 'tab-active' : 'tab-inactive'}`}
                        >
                          .cursorrules
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Checkpoints */}
                  {versions.length > 1 && (
                    <div className="flex items-center gap-1.5 p-1 rounded-xl border text-[9px] w-fit" style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)' }}>
                      <span className="text-[8px] text-zinc-500 uppercase font-bold tracking-tight px-1">Checkpoints:</span>
                      {versions.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setCurrentVersionIdx(idx);
                            setSelectedFile(null);
                          }}
                          className={`px-1.5 py-0.5 rounded font-mono font-bold transition cursor-pointer ${currentVersionIdx === idx ? 'bg-emerald-500 text-white' : 'text-zinc-400'}`}
                        >
                          v{idx + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions: Copy & Download (Only visible in Spec tab) */}
                {activePreviewTab === 'spec' && (
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">Compiled Output</span>
                    <div className="flex items-center gap-1.5">
                      <button onClick={downloadMarkdown} className="px-2 py-1 rounded border text-[9px] font-medium hover:bg-zinc-800 transition cursor-pointer" style={{ borderColor: 'var(--input-border)', color: 'var(--text-main)' }}>
                        Download
                      </button>
                      <button onClick={copyToClipboard} className="px-2 py-1 rounded border text-[9px] font-medium hover:bg-zinc-800 transition cursor-pointer" style={{ borderColor: 'var(--input-border)', color: 'var(--text-main)' }}>
                        {copied ? "Copied! ✓" : "Copy"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Token savings statistics (Only visible in Spec tab) */}
                {activePreviewTab === 'spec' && (
                  <div className="mb-3 p-2.5 border rounded-xl text-[9px] font-mono flex flex-wrap justify-between items-center gap-2" style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}>
                    <div>
                      <span className="text-emerald-500 font-semibold inline-flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="fill-emerald-500 stroke-none"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                        ~{stats?.saved?.toLocaleString()} Tokens Optimized
                      </span>
                      <span className="ml-1 font-light" style={{ color: 'var(--text-muted)' }}>(~${stats?.dollars} Context saved)</span>
                    </div>
                    <span className="px-1 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                      v{currentVersionIdx + 1}
                    </span>
                  </div>
                )}
              </div>

              {/* Compiled Output Viewbox */}
              <div className="flex-1 rounded-xl p-3 overflow-y-auto border border-white/[0.08] leading-relaxed shadow-inner relative flex flex-col justify-between" style={{ backgroundColor: 'var(--code-bg)' }}>
                {isCompiling ? (
                  <div className="space-y-4 animate-pulse p-2 font-sans select-none flex-1">
                    <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-semibold uppercase tracking-wider mb-4 bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20 w-fit">
                      <span className="flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-spin"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10c0 2-3 3-3 3"/></svg>
                        Archiving & generating prompt template...
                      </span>
                    </div>
                    <div className="space-y-2 pt-2">
                      <div className="h-2 bg-white/[0.1] rounded w-1/4 mb-3"></div>
                      <div className="h-1.5 bg-white/[0.05] rounded w-3/4"></div>
                      <div className="h-1.5 bg-white/[0.05] rounded w-1/2"></div>
                    </div>
                  </div>
                ) : activePreviewTab === 'spec' ? (
                  /* TAB A: SPEC SHEET VIEW */
                  <div className="flex-1 flex flex-col min-h-0 overflow-y-auto space-y-5">
                    {/* Prompt Quality Panel */}
                    {(() => {
                      const analysis = analyzePromptQuality(currentPromptContent, promptMode, promptDetail, agentType, selectedStack, dataRequirement);
                      if (!analysis) return null;
                      return (
                        <div className="p-3 border rounded-xl space-y-2 select-none text-[10px] shrink-0 font-sans" style={{ borderColor: 'var(--input-border)', backgroundColor: 'var(--choice-bg)' }}>
                          <div className="flex items-center justify-between border-b pb-1.5" style={{ borderColor: 'var(--glass-border)' }}>
                            <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                              <SvgIcon name="idea" className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span>Prompt Quality Analysis</span>
                            </span>
                            <span className="font-mono text-[9px] text-[var(--text-muted)]">
                              Estimated Size: <strong className="text-emerald-500 font-semibold">{analysis.tokenEstimate.toLocaleString()} tokens</strong>
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[9px] pt-1">
                            <div className="flex items-center justify-between">
                              <span style={{ color: 'var(--text-muted)' }}>Architecture Clarity:</span>
                              <span className="font-bold text-emerald-500">{analysis.grades.architecture}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span style={{ color: 'var(--text-muted)' }}>Scope Control:</span>
                              <span className="font-bold text-emerald-500">{analysis.grades.scope}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span style={{ color: 'var(--text-muted)' }}>Database Consistency:</span>
                              <span className={`font-bold ${analysis.grades.database === 'Fair' ? 'text-amber-500' : 'text-emerald-500'}`}>{analysis.grades.database}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span style={{ color: 'var(--text-muted)' }}>Security Guidance:</span>
                              <span className={`font-bold ${analysis.grades.security === 'Fair' ? 'text-amber-500' : 'text-emerald-500'}`}>{analysis.grades.security}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span style={{ color: 'var(--text-muted)' }}>Token Efficiency:</span>
                              <span className="font-bold text-emerald-500">{analysis.grades.token}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span style={{ color: 'var(--text-muted)' }}>Verification Quality:</span>
                              <span className="font-bold text-emerald-500">{analysis.grades.verification}</span>
                            </div>
                          </div>
                          <div className="text-[8px] text-[var(--text-dim)] pt-1 text-center font-mono italic">
                            {analysis.recommendation}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Spec Text Content */}
                    <div className="font-mono text-[10px] text-emerald-400 select-all whitespace-pre-wrap p-2.5 rounded-lg border flex-1" style={{ borderColor: 'var(--glass-border)', backgroundColor: 'var(--choice-bg)' }}>
                      {cleanMarkdownForDisplay(currentPromptContent)}
                    </div>

                    {/* Follow-Up Prompts Section */}
                    {(() => {
                      const followUps = getFollowUpPrompts(promptMode, appName, selectedStack);
                      return (
                        <div className="mt-6 border-t pt-4 space-y-2.5 shrink-0 text-left font-sans" style={{ borderColor: 'var(--glass-border)' }}>
                          <h5 className="text-[10px] uppercase font-mono tracking-wider font-bold text-[var(--text-main)] flex items-center gap-1.5">
                            <SvgIcon name="document" className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <span>Optional Follow-Up Prompts</span>
                          </h5>
                          <p className="text-[9px] text-[var(--text-muted)] leading-relaxed">
                            Pasting the full master spec repeatedly wastes token context. Use these targeted instructions for subsequent edits:
                          </p>
                          <div className="space-y-2">
                            {followUps.map((fu) => (
                              <div key={fu.title} className="p-2.5 border rounded-lg flex flex-col gap-1.5" style={{ borderColor: 'var(--input-border)', backgroundColor: 'var(--choice-bg)' }}>
                                <div className="flex items-center justify-between">
                                  <span className="text-[9px] font-bold text-[var(--text-main)]">{fu.title}</span>
                                  <button
                                    onClick={() => {
                                      navigator.clipboard.writeText(fu.prompt);
                                      alert(`Copied: ${fu.title}`);
                                    }}
                                    className="px-2 py-0.5 rounded text-[8px] font-bold text-emerald-450 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 cursor-pointer"
                                  >
                                    Copy
                                  </button>
                                </div>
                                <pre className="text-[8px] text-[var(--text-muted)] font-mono whitespace-pre-wrap leading-normal select-all bg-black/20 p-2 rounded border border-[var(--input-border)] max-h-[80px] overflow-y-auto">
                                  {fu.prompt}
                                </pre>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                ) : (
                  /* TAB B: WORKSPACE FILE EXPLORER VIEW */
                  (() => {
                    const validation = validateFileTags(currentPromptContent);
                    const parsedFiles = parseCodebaseFiles(currentPromptContent);
                    const fileList = Object.keys(parsedFiles);

                    if (fileList.length === 0) {
                      if (!validation.isValid) {
                        return (
                          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4 my-auto select-none font-sans">
                            <SvgIcon name="warning" className="w-8 h-8 text-rose-500 shrink-0" />
                            <h5 className="text-[11px] font-bold text-zinc-350">Workspace Construction Failed</h5>
                            <p className="text-[10px] max-w-xs text-zinc-500 leading-normal">
                              We detected malformed codebase tags in the generated prompt, making it impossible to render the file tree:
                            </p>
                            <div className="w-full text-left p-3 bg-rose-500/10 border border-rose-500/25 rounded-lg text-[9px] text-rose-400 font-mono space-y-1 overflow-x-auto max-h-[150px]">
                              {validation.errors.map((err, idx) => (
                                <div key={idx}>• {err}</div>
                              ))}
                            </div>
                          </div>
                        );
                      }
                      return (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4 my-auto select-none font-sans">
                          <SvgIcon name="folder" className="w-8 h-8 text-zinc-400 shrink-0" />
                          <h5 className="text-[11px] font-bold text-zinc-300">Workspace is Ephemeral</h5>
                          <p className="text-[10px] max-w-xs text-zinc-500 leading-normal">
                            No codebase components or files were structured in this checkpoint. Switch tab back to Spec Sheet or request a code feature.
                          </p>
                        </div>
                      );
                    }

                    if (selectedFile) {
                      const activeCode = parsedFiles[selectedFile] || '';
                      
                      const handleEditCode = (newCode) => {
                        const updatedPrompt = updateFileContentInPrompt(currentPromptContent, selectedFile, newCode);
                        const updatedVersions = [...versions];
                        updatedVersions[currentVersionIdx] = updatedPrompt;
                        setVersions(updatedVersions);
                      };

                      return (
                        <div className="flex-1 flex flex-col h-full text-left font-sans animate-fade-in space-y-2">
                          {/* File editor controls */}
                          <div className="flex items-center justify-between pb-2 border-b border-zinc-800 shrink-0">
                            <button
                              onClick={() => setSelectedFile(null)}
                              className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-[10px] text-zinc-300 transition cursor-pointer font-bold inline-flex items-center gap-1"
                            >
                              ← Tree
                            </button>
                            <div className="flex flex-col items-center max-w-[180px]">
                              <span className="text-[10px] font-mono text-zinc-350 font-bold truncate w-full text-center">{selectedFile.split('/').pop()}</span>
                              <span className="text-[7px] font-mono text-emerald-400 uppercase tracking-wider font-bold">Editing Live</span>
                            </div>
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(activeCode);
                                alert(`Copied code for ${selectedFile}`);
                              }}
                              className="px-2 py-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-[9px] text-emerald-450 border border-emerald-500/20 transition cursor-pointer font-bold"
                            >
                              Copy
                            </button>
                          </div>
                          {/* Code edit Monaco Editor */}
                          <div className="flex-1 w-full rounded-lg overflow-hidden border border-zinc-850 bg-zinc-950/80 p-1" style={{ minHeight: '380px' }}>
                            <Editor
                              height="380px"
                              language={getLanguageFromFilename(selectedFile)}
                              theme={theme === 'dark' ? 'vs-dark' : 'light'}
                              value={activeCode}
                              onChange={(val) => handleEditCode(val || '')}
                              loading={<div className="p-4 text-[10px] text-zinc-500 font-mono">Loading Monaco Editor...</div>}
                              options={{
                                fontSize: 10,
                                fontFamily: 'Plus Jakarta Sans, monospace',
                                minimap: { enabled: false },
                                lineNumbers: 'on',
                                scrollbar: {
                                  vertical: 'auto',
                                  horizontal: 'auto'
                                },
                                automaticLayout: true,
                                readOnly: false,
                                contextmenu: false,
                              }}
                            />
                          </div>
                        </div>
                      );
                    }

                    // Render File Explorer directory tree list
                    const tree = buildFileTree(parsedFiles);
                    return (
                      <div className="flex-1 flex flex-col h-full text-left font-sans select-none animate-fade-in">
                        {!validation.isValid && (
                          <div className="mb-3 p-2.5 bg-amber-500/10 border border-amber-500/25 rounded-lg text-[9px] text-amber-400 font-sans leading-normal">
                            <div className="font-bold flex items-center gap-1.5 mb-1">
                              <SvgIcon name="warning" className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                              <span>Codebase Parsing Issues Detected</span>
                            </div>
                            <ul className="list-disc list-inside font-mono text-[8px] space-y-0.5 opacity-90">
                              {validation.errors.map((err, idx) => (
                                <li key={idx} className="truncate" title={err}>{err}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <span className="text-[9px] uppercase font-mono tracking-wider font-bold block mb-2 text-zinc-500">Root Directory</span>
                        <div className="flex-1 overflow-y-auto space-y-1 pr-1">
                          {Object.values(tree).map((node) => (
                            <FileNode
                              key={node.path}
                              node={node}
                              onSelectFile={(path) => setSelectedFile(path)}
                              selectedFile={selectedFile}
                              openFolders={openFolders}
                              toggleFolder={toggleFolder}
                            />
                          ))}
                        </div>
                        <div className="mt-3 p-2.5 rounded-lg border border-zinc-800/80 bg-zinc-900/40 text-[9px] text-zinc-500 leading-normal flex items-start gap-1.5">
                          <SvgIcon name="idea" className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                          <span>Click on directories to expand folders, or files to inspect/copy codebase segments.</span>
                        </div>
                      </div>
                    );
                  })()
                )}
              </div>

              {/* Continuous Prompt Refinements input */}
              <div className="space-y-2 pt-3 border-t shrink-0" style={{ borderColor: 'var(--glass-border)' }}>
                <span className="text-[8px] uppercase font-mono tracking-wider font-semibold flex items-center gap-1" style={{ color: 'var(--text-dim)' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                  Adjust Prompt Constraints
                </span>
                <form onSubmit={handleRefinePrompt} className="flex gap-1.5">
                  <input
                    type="text"
                    className="liquid-input text-[11px] !p-1.5"
                    placeholder="Request prompt edits (e.g. Add Zod schemas)..."
                    value={refinementInput}
                    onChange={(e) => setRefinementInput(e.target.value)}
                    disabled={isCompiling}
                  />
                  <button
                    type="submit"
                    disabled={isCompiling || !refinementInput.trim()}
                    className="liquid-btn-primary text-xs !py-1.5 !px-3 shrink-0 shadow-md"
                  >
                    {isCompiling ? '...' : 'Refine'}
                  </button>
                </form>
              </div>
            </>
          )}

        </div>
      </section>

      {/* Model settings configuration modal — full-screen scrollable sheet */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="h-full w-full">
          <div className="liquid-glass-card relative mx-auto flex h-[100dvh] w-full max-w-none flex-col overflow-hidden shadow-2xl !p-5 sm:!p-6" style={{ borderRadius: 0, border: 'none' }}>
            <div className="flex items-center justify-between pb-2 border-b mb-3" style={{ borderColor: 'var(--input-border)' }}>
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                <h3 className="text-base font-bold tracking-tight" style={{ color: 'var(--text-main)' }}>
                  Connect your AI
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] uppercase font-mono px-2 py-1 rounded font-semibold border" style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text-main)' }}>
                  {customKeys[provider] ? `${provider.toUpperCase()} connected` : 'BYOK'}
                </span>
                <button type="button" onClick={() => setIsModalOpen(false)} className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)] cursor-pointer" aria-label="Close AI connections">✕</button>
              </div>
            </div>

            <div className="text-xs leading-relaxed font-light mb-3" style={{ color: 'var(--text-muted)' }}>
              <p>
                Connect provider keys once, then assign any connected model to your AI team. Keys are used only for requests you initiate.
              </p>
            </div>

            <div className="mb-3 flex w-fit gap-1 rounded-lg border p-1" style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)' }}>
              <button type="button" onClick={() => setSettingsView('connection')} className={`rounded-md px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${settingsView === 'connection' ? 'bg-emerald-500 text-slate-950' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}>1. Connections</button>
              <button type="button" onClick={() => {
                setSettingsView('team');
                Object.keys(customKeys).forEach((providerId) => {
                  if (!liveModels[providerId]?.length) fetchLiveModels(providerId);
                });
              }} className={`rounded-md px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${settingsView === 'team' ? 'bg-emerald-500 text-slate-950' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}>2. Team roles</button>
            </div>

            <div className={`${settingsView === 'connection' ? 'grid xl:grid-cols-[minmax(250px,0.75fr)_minmax(0,1.45fr)]' : 'block'} min-h-0 flex-1 gap-4`}>
            <aside className={`${settingsView === 'connection' ? 'block xl:row-span-2' : 'hidden'} rounded-xl border p-1.5`} style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)' }}>
              <div className="px-2 pb-1 pt-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-dim)]">Providers</div>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'google', name: 'Google Gemini' },
                { id: 'anthropic', name: 'Anthropic Claude' },
                { id: 'openai', name: 'OpenAI' },
                { id: 'groq', name: 'Groq' },
                { id: 'deepseek', name: 'DeepSeek' },
                { id: 'grok', name: 'xAI Grok' },
                { id: 'kimi', name: 'Moonshot AI (Kimi)' },
                { id: 'mistral', name: 'Mistral AI' },
                { id: 'together', name: 'Together AI' },
                { id: 'perplexity', name: 'Perplexity' },
                { id: 'openrouter', name: 'OpenRouter' },
                { id: 'ollama', name: 'Ollama (Local)' }
              ].map((prov) => {
                const isProviderConnected = prov.id === 'ollama' || Boolean(customKeys[prov.id]);
                return (
                <button
                  key={prov.id}
                  type="button"
                  onClick={() => {
                    setProvider(prov.id);
                    setTempKeyInput(customKeys[prov.id] || '');
                    const models = effectiveModels(prov.id);
                    if (models.length > 0) {
                      setModelId(models[0].id);
                    }
                    if (customKeys[prov.id]) fetchLiveModels(prov.id);
                  }}
                  className={`py-2 px-2.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center justify-between gap-2 ${
                    provider === prov.id 
                      ? 'bg-emerald-500 text-white shadow-sm font-bold scale-[1.01]' 
                      : isProviderConnected ? 'text-emerald-300 bg-emerald-500/5 hover:bg-emerald-500/10' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span>{prov.name}</span>
                  <span className="flex shrink-0 items-center gap-1 text-[9px] font-mono uppercase">
                    <span className={`h-2 w-2 rounded-full ${isProviderConnected ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-zinc-600'}`} />
                    {isProviderConnected ? 'Active' : 'Not set'}
                  </span>
                </button>
                );
              })}
            </div>
            </aside>

            <div className={`${settingsView === 'team' ? 'block' : 'hidden'} mb-4 rounded-xl border p-4 space-y-3`} style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider font-bold text-emerald-400">Team assignments</span>
                <span className="text-xs text-[var(--text-dim)]">Choose a live model, or use a custom ID</span>
              </div>
              {STUDIO_AGENTS.map((agent) => {
                const assignment = roleAssignments[agent.id];
                const assignedModels = effectiveModels(assignment.provider);
                const isConnected = assignment.provider === 'ollama' || Boolean(customKeys[assignment.provider]);
                const hasKnownModel = assignedModels.some((model) => model.id === assignment.modelId);
                return (
                  <div key={agent.id} className="grid grid-cols-1 gap-3 rounded-xl border p-3 md:grid-cols-[minmax(220px,1fr)_180px_minmax(280px,1.35fr)] md:items-center" style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)' }}>
                    <div className="flex min-w-0 items-center gap-3">
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-black ${
                        agent.accent === 'violet' ? 'bg-violet-500/20 text-violet-300' :
                        agent.accent === 'sky' ? 'bg-sky-500/20 text-sky-300' :
                        agent.accent === 'amber' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'
                      }`}>{agent.name.slice(0, 1)}</span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 text-sm font-semibold text-[var(--text-main)]">{agent.name}<span className={`text-[10px] font-mono font-normal ${isConnected ? 'text-emerald-400' : 'text-amber-400'}`}>{isConnected ? '● Ready' : '● Needs key'}</span></span>
                        <span className="block truncate text-xs text-[var(--text-muted)]">{agent.role}</span>
                        <span className="block truncate text-[10px] text-[var(--text-dim)]">{agent.summary}</span>
                      </span>
                    </div>
                    <select value={assignment.provider} onChange={(e) => {
                      const nextProvider = e.target.value;
                      const nextModel = effectiveModels(nextProvider)?.[0]?.id || '';
                      setRoleAssignments((current) => {
                        const updated = { ...current, [agent.id]: { provider: nextProvider, modelId: nextModel } };
                        localStorage.setItem('vibe_hatch_role_assignments', JSON.stringify(updated));
                        return updated;
                      });
                      if (customKeys[nextProvider]) fetchLiveModels(nextProvider);
                    }} className="rounded-md border px-2 py-2 bg-[var(--choice-bg)] border-[var(--input-border)] text-sm text-[var(--text-main)] cursor-pointer">
                      {Object.keys(PROVIDER_MODELS).map((providerId) => <option key={providerId} value={providerId}>{PROVIDER_LABELS[providerId] || providerId}</option>)}
                    </select>
                    <div className="min-w-0">
                      <select
                        value={hasKnownModel ? assignment.modelId : '__custom__'}
                        onChange={(e) => {
                          if (e.target.value === '__custom__') return;
                          setRoleAssignments((current) => {
                            const updated = { ...current, [agent.id]: { ...current[agent.id], modelId: e.target.value } };
                            localStorage.setItem('vibe_hatch_role_assignments', JSON.stringify(updated));
                            return updated;
                          });
                        }}
                        aria-label={`${agent.name} model`}
                        className="w-full rounded-md border px-2 py-2 bg-[var(--input-bg)] border-[var(--input-border)] text-[var(--text-main)] font-mono text-sm cursor-pointer"
                      >
                        {assignedModels.map((model) => <option key={model.id} value={model.id}>{model.name}</option>)}
                        <option value="__custom__">Custom model ID…</option>
                      </select>
                      {!hasKnownModel && (
                        <input
                          value={assignment.modelId}
                          onChange={(e) => setRoleAssignments((current) => {
                            const updated = { ...current, [agent.id]: { ...current[agent.id], modelId: e.target.value } };
                            localStorage.setItem('vibe_hatch_role_assignments', JSON.stringify(updated));
                            return updated;
                          })}
                          placeholder="Enter model ID"
                          aria-label={`${agent.name} custom model ID`}
                          className="mt-2 w-full rounded-md border px-2 py-2 bg-[var(--input-bg)] border-[var(--input-border)] text-[var(--text-main)] font-mono text-sm"
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={`${settingsView === 'connection' ? 'flex xl:col-start-2 xl:row-start-1' : 'hidden'} flex-wrap items-center justify-between gap-2 rounded-xl border p-3`} style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}>
              <span className="!text-[11px] text-[var(--text-muted)]">{modelsStatus || 'Model lists load live from your provider — built-in lists are only a fallback, and any model ID can be typed.'}</span>
              <button
                type="button"
                onClick={() => fetchLiveModels(provider)}
                disabled={isFetchingModels}
                className="shrink-0 cursor-pointer rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 !text-[11px] font-semibold text-emerald-400 transition hover:bg-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isFetchingModels ? 'Loading models…' : `Load live ${provider} models`}
              </button>
            </div>

            <form onSubmit={handleSaveKey} className={`${settingsView === 'connection' ? 'block xl:col-start-2 xl:row-start-2' : 'hidden'} space-y-2 rounded-xl border p-3`} style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}>
              <div>
                <label className="block !text-[11px] font-mono uppercase tracking-wider mb-1 font-semibold">
                  Paste API Key:
                </label>
                <input
                  type={provider === 'ollama' ? "text" : "password"}
                  disabled={provider === 'ollama'}
                  placeholder={
                    provider === 'google' ? "Paste key (e.g., AIzaSy...)" :
                      provider === 'anthropic' ? "Paste key (e.g., sk-ant-...)" :
                        provider === 'openrouter' ? "Paste key (e.g., sk-or-v1-...)" :
                          provider === 'ollama' ? "No key needed (Localhost)" :
                            "Paste key (e.g., sk-...)"
                  }
                  value={provider === 'ollama' ? "" : tempKeyInput}
                  onChange={(e) => setTempKeyInput(e.target.value)}
                  className="liquid-input font-mono !text-[12px] !py-1.5"
                />
                
                {provider !== 'ollama' && (
                  <>
                    <div className="!text-[11px] pt-1 pl-0.5">
                      <a 
                        href={getApiKeyLink()} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-emerald-500 hover:text-emerald-400 font-semibold underline inline-flex items-center gap-1"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-0.5"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3M17 6l3 3"/></svg>
                        Get your {getActiveModelLabel()} API Key ↗
                      </a>
                    </div>

                    <div className="space-y-1 mt-2 text-left border-t pt-2" style={{ borderColor: 'var(--glass-border)' }}>
                      <label className="block !text-[10px] font-mono uppercase tracking-wider font-semibold">
                        Daily request reminder:
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="5"
                          max="1000"
                          value={byokSafetyBudget}
                          onChange={(e) => {
                            const val = parseInt(e.target.value) || 50;
                            setByokSafetyBudget(val);
                            localStorage.setItem('vibe_hatch_byok_budget', val.toString());
                          }}
                          className="liquid-input font-mono !text-[12px] w-24 !p-1.5"
                        />
                        <span className="!text-[11px] text-zinc-500">
                          requests. Warns you as usage approaches this limit.
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1 mt-2 text-left border-t pt-2" style={{ borderColor: 'var(--glass-border)' }}>
                      <label className="block !text-[10px] font-mono uppercase tracking-wider font-semibold">
                        Daily token reminder:
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="1000"
                          max="10000000"
                          step="1000"
                          value={byokTokenBudget}
                          onChange={(e) => {
                            const val = parseInt(e.target.value) || 100000;
                            setByokTokenBudget(val);
                            localStorage.setItem('vibe_hatch_byok_token_budget', val.toString());
                          }}
                          className="liquid-input font-mono !text-[12px] w-28 !p-1.5"
                        />
                        <span className="!text-[11px] text-zinc-500">
                          tokens. Warns you as token consumption approaches this limit.
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="sticky bottom-0 z-10 -mb-3 -mx-3 mt-2 flex items-center justify-end gap-3 border-t px-3 pb-3 pt-2 backdrop-blur-md sm:-mb-3 sm:-mx-3 sm:px-3 sm:pb-3" style={{ borderColor: 'var(--input-border)', backgroundColor: 'var(--glass-bg)' }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 !text-[11px] font-medium rounded-lg transition cursor-pointer"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Cancel
                </button>
                <button type="submit" className="liquid-btn-primary !text-[11px] !py-2 !px-5 shadow-md cursor-pointer flex items-center gap-1.5 justify-center">
                  Activate Settings
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                </button>
              </div>
            </form>
            </div>
          </div>
          </div>
        </div>
      )}

      {/* Prompt Parameters Configuration modal */}
      {isParamsOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="flex min-h-full flex-col items-center justify-center p-3 sm:p-6">
          <div className="liquid-glass-card max-w-md w-full relative shadow-2xl border border-white/[0.15] !p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--input-border)' }}>
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
                <h3 className="text-base font-bold tracking-tight" style={{ color: 'var(--text-main)' }}>
                  Prompt Parameters
                </h3>
              </div>
              <span className="text-[9px] uppercase font-mono px-2 py-0.5 rounded font-semibold border" style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text-main)' }}>
                Fine-tuning
              </span>
            </div>

            <div className="space-y-4 text-xs">
              {/* Temperature Slider */}
              <div className="space-y-1.5 text-left">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-zinc-300">Generation Temperature</span>
                  <span className="font-mono text-emerald-400 font-bold">{temperature}</span>
                </div>
                <input 
                  type="range" 
                  min="0.1" 
                  max="1.0" 
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-1 bg-zinc-800 rounded-lg appearance-none"
                />
                <p className="text-[10px] leading-relaxed text-zinc-500">
                  Lower settings generate structured, precise prompt formats. Higher values suggest more creative layout ideas.
                </p>
              </div>

              {/* Max Output Tokens Selector */}
              <div className="space-y-1.5 text-left">
                <span className="font-semibold text-zinc-300 block">Max Target Output Tokens</span>
                <select
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                  className="liquid-input text-xs font-mono w-full cursor-pointer py-2 px-3 rounded-lg border focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)', color: 'var(--text-main)' }}
                >
                  <option value="2000" className="bg-zinc-900 text-white">2,000 Tokens (~1,500 words)</option>
                  <option value="4000" className="bg-zinc-900 text-white">4,000 Tokens (~3,000 words)</option>
                  <option value="8000" className="bg-zinc-900 text-white">8,000 Tokens (~6,000 words)</option>
                </select>
              </div>

              {/* System nudge override */}
              <div className="space-y-1.5 text-left">
                <span className="font-semibold text-zinc-300 block">Custom Prompt Constraints Nudge</span>
                <textarea
                  value={systemNudge}
                  onChange={(e) => setSystemNudge(e.target.value)}
                  className="liquid-input w-full h-16 text-xs resize-none"
                  placeholder="e.g. Focus on clean code layout. Instruct the AI to structure standard unit tests for components."
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsParamsOpen(false)}
                className="liquid-btn-primary text-xs !py-2 !px-5 shadow-md cursor-pointer"
              >
                Apply Parameters
              </button>
            </div>
          </div>
          </div>
        </div>
      )}

      {/* Limit exhaustion modal */}
      {isLimitModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="flex min-h-full flex-col items-center justify-center p-3 sm:p-6">
          <div className="liquid-glass-card max-w-md w-full relative border border-white/[0.15] !p-6 text-center space-y-4">
            <div className="flex justify-center text-emerald-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C7 2 3 7 3 14c0 4.4 4 8 9 8s9-3.6 9-8c0-7-4-12-9-12z"/></svg>
            </div>
            <h3 className="text-lg font-bold tracking-tight" style={{ color: 'var(--text-main)' }}>
              Daily Capacity Reached!
            </h3>
            <p className="text-xs leading-relaxed font-light" style={{ color: 'var(--text-muted)' }}>
              Our shared community server has hit its capacity. Please connect your personal API key to continue generating prompts instantly at zero cost!
            </p>
            <div className="flex flex-col gap-2 pt-2">
              <button
                onClick={() => { setIsLimitModalOpen(false); setIsModalOpen(true); }}
                className="liquid-btn-primary text-xs w-full flex items-center justify-center gap-1.5"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3M17 6l3 3"/></svg>
                Connect Free Key in Settings
              </button>
              <button
                onClick={() => setIsLimitModalOpen(false)}
                className="text-xs font-medium transition py-2"
                style={{ color: 'var(--text-dim)' }}
              >
                Close
              </button>
            </div>
          </div>
          </div>
        </div>
      )}

      {/* Mobile/Tablet Drawer Backdrop overlays */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-35 md:hidden animate-fade-in"
        />
      )}
      {isPreviewOpen && (
        <div 
          onClick={() => setIsPreviewOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-25 lg:hidden animate-fade-in"
        />
      )}
      {/* Advanced Settings Drawer Overlay */}
      {isStackDrawerOpen && (
        <>
          {/* Backdrop */}
          <div 
            onClick={() => setIsStackDrawerOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 transition-opacity animate-fade-in"
          />
          {/* Drawer Panel */}
          <div 
            className="fixed top-0 right-0 h-full w-[95vw] sm:w-[540px] md:w-[600px] max-w-2xl bg-zinc-900 border-l border-zinc-800 z-50 flex flex-col shadow-2xl transition-transform ease-out duration-300 translate-x-0 animate-slide-in"
            style={{ backgroundColor: 'var(--choice-bg)', borderColor: 'var(--input-border)' }}
          >
            {/* Header */}
            <div className="p-4.5 border-b border-zinc-800 flex items-center justify-between" style={{ borderColor: 'var(--input-border)' }}>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold text-[var(--text-main)] flex items-center gap-1.5">
                  <SvgIcon name="settings" className="w-4 h-4 text-[var(--text-main)] shrink-0" />
                  <span>Advanced Settings</span>
                </span>
              </div>
              <button 
                onClick={() => setIsStackDrawerOpen(false)}
                className={`p-1 rounded transition cursor-pointer ${theme === 'dark' ? 'hover:bg-zinc-800 text-zinc-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-900'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4.5 space-y-6 text-sm text-left">
              {/* Tech Stack Matchmaker */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[var(--text-main)] flex items-center gap-1.5">
                    <SvgIcon name="wrench" className="w-3.5 h-3.5 text-[var(--text-main)] shrink-0" />
                    <span>Tech Matchmaker</span>
                  </span>
                  <span className={`font-mono text-[10px] px-2 py-0.5 rounded font-bold ${theme === 'dark' ? 'bg-zinc-800 text-zinc-400' : 'bg-slate-200/60 text-slate-600'}`}>
                    {selectedStack.length} selected
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)] leading-normal">
                  Select technologies to automatically customize prompt templates and inject framework-specific configurations:
                </p>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  {TECH_OPTIONS.map(tech => {
                    const active = selectedStack.includes(tech.id);
                    return (
                      <button
                        key={tech.id}
                        title={tech.desc}
                        onClick={() => {
                          setSelectedStack(prev => 
                            prev.includes(tech.id) 
                              ? prev.filter(t => t !== tech.id) 
                              : [...prev, tech.id]
                          );
                        }}
                        className={`p-3.5 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer border select-none flex flex-col gap-1.5 ${
                          active 
                            ? (theme === 'dark' 
                                ? 'bg-emerald-500/10 text-emerald-450 border-emerald-500/30 font-bold' 
                                : 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30 font-bold') 
                            : (theme === 'dark'
                                ? 'bg-zinc-800/40 text-zinc-400 border-zinc-700/60 hover:border-zinc-500'
                                : 'bg-slate-100/90 text-slate-700 border-slate-200/80 hover:border-slate-450 hover:bg-slate-200/40')
                        }`}
                      >
                        <span className={`font-bold text-[13px] ${active ? '' : (theme === 'dark' ? 'text-zinc-200' : 'text-slate-800')}`}>{tech.label}</span>
                        <span className={`text-[11px] leading-relaxed font-normal ${active ? (theme === 'dark' ? 'text-emerald-500/70' : 'text-emerald-800/70') : (theme === 'dark' ? 'text-zinc-500' : 'text-slate-500')}`}>{tech.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Agent Prompt Options */}
              <div className="space-y-3">
                <span className="text-sm font-bold text-[var(--text-main)] flex items-center gap-1.5">
                  <SvgIcon name="idea" className="w-3.5 h-3.5 text-[var(--text-main)] shrink-0" />
                  <span>Agent Prompt Configuration</span>
                </span>
                <p className="text-xs text-[var(--text-muted)] leading-normal">
                  Customize the prompt mode, detail level, and optimize execution boundaries for target coding agents:
                </p>
                <div className="space-y-3.5 pt-1">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">Prompt Mode</label>
                    <select 
                      value={promptMode} 
                      onChange={(e) => {
                        setPromptMode(e.target.value);
                        localStorage.setItem('vibe_hatch_prompt_mode', e.target.value);
                      }}
                      className="w-full p-2.5 rounded-lg border text-xs font-mono bg-[var(--choice-bg)] text-[var(--text-main)] border-[var(--input-border)] cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
                    >
                      <option value="new_project">New Project (Scratch Scaffolding)</option>
                      <option value="existing_project">Existing Project / Continue Development</option>
                      <option value="feature">Feature Implementation</option>
                      <option value="bug_fix">Bug Fix & Troubleshooting</option>
                      <option value="ui_improvement">UI/UX Polish Refinement</option>
                      <option value="refactor">Code Refactoring</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">Prompt Detail Level</label>
                    <select 
                      value={promptDetail} 
                      onChange={(e) => {
                        setPromptDetail(e.target.value);
                        localStorage.setItem('vibe_hatch_prompt_detail', e.target.value);
                      }}
                      className="w-full p-2.5 rounded-lg border text-xs font-mono bg-[var(--choice-bg)] text-[var(--text-main)] border-[var(--input-border)] cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
                    >
                      <option value="compact">Compact (Token-Sensitive)</option>
                      <option value="balanced">Balanced (Recommended Default)</option>
                      <option value="detailed">Detailed (Exhaustive Blueprint)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">Agent Target Optimization</label>
                    <select 
                      value={agentType} 
                      onChange={(e) => {
                        setAgentType(e.target.value);
                        localStorage.setItem('vibe_hatch_agent_type', e.target.value);
                      }}
                      className="w-full p-2.5 rounded-lg border text-xs font-mono bg-[var(--choice-bg)] text-[var(--text-main)] border-[var(--input-border)] cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
                    >
                      <option value="generic">Generic Coding Agent</option>
                      <option value="codex">Codex</option>
                      <option value="gemini">Gemini</option>
                      <option value="claude_code">Claude Code</option>
                      <option value="cursor">Cursor AI Composer</option>
                      <option value="windsurf">Windsurf</option>
                    </select>
                  </div>
                </div>
              </div>

              <hr className="border-zinc-800/80" style={{ borderColor: 'var(--glass-border)' }} />

              {/* Red Team Audit */}
              <div className="space-y-3">
                <span className="text-sm font-bold text-[var(--text-main)] flex items-center gap-1.5">
                  <SvgIcon name="lock" className="w-3.5 h-3.5 text-[var(--text-main)] shrink-0" />
                  <span>Security & Performance</span>
                </span>
                <p className="text-xs text-[var(--text-muted)] leading-normal">
                  Toggle on-demand security auditing to scan code templates for vulnerabilities, database race conditions, and performance bottlenecks:
                </p>
                <label className="flex items-center gap-3 cursor-pointer text-[var(--text-main)] hover:brightness-110 select-none w-fit pt-1">
                  <input 
                    type="checkbox" 
                    checked={runRedTeam} 
                    onChange={(e) => setRunRedTeam(e.target.checked)} 
                    className="accent-emerald-500 rounded cursor-pointer w-5 h-5"
                  />
                  <span className="font-bold text-xs text-[var(--text-main)]">Run Red-Team Security Audit</span>
                </label>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-zinc-800 flex gap-3.5" style={{ borderColor: 'var(--input-border)' }}>
              <button
                onClick={() => {
                  setSelectedStack([]);
                  setRunRedTeam(false);
                  setPromptMode('new_project');
                  localStorage.setItem('vibe_hatch_prompt_mode', 'new_project');
                  setPromptDetail('balanced');
                  localStorage.setItem('vibe_hatch_prompt_detail', 'balanced');
                  setAgentType('generic');
                  localStorage.setItem('vibe_hatch_agent_type', 'generic');
                }}
                className={`flex-1 py-3 rounded-xl transition cursor-pointer font-bold text-xs ${theme === 'dark' ? 'bg-zinc-800 hover:bg-zinc-750 text-zinc-300' : 'bg-slate-200 hover:bg-slate-350 text-slate-850'}`}
              >
                Reset All
              </button>
              <button
                onClick={() => setIsStackDrawerOpen(false)}
                className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black transition cursor-pointer font-bold text-xs"
              >
                Apply Settings
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
