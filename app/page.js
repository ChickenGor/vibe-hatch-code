"use client";
import { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { buildStructuredHandoff } from '../lib/build-handoff';
import ProjectWork from './project-work';
import AgentAvatar, { agentIdFromOwner } from './agent-avatar';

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
          className="flex w-full items-center gap-1.5 rounded-md py-1 text-left font-mono text-[12px] text-[var(--text-muted)] transition-colors hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)]"
        >
          <span className="w-3 text-[10px] text-[var(--text-dim)]">{isOpen ? '▼' : '▶'}</span>
          <span className="flex min-w-0 items-center gap-1.5">
            <SvgIcon name="folder" className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{node.name}</span>
          </span>
        </button>
        {isOpen && (
          <div className="ml-1.5 space-y-0.5 border-l border-[var(--glass-border)] pl-1.5">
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
      className={`flex w-full items-center gap-1.5 truncate rounded-md py-1 pl-4 text-left font-mono text-[12px] transition-colors ${
        active
          ? 'bg-[var(--choice-hover)] font-medium text-[var(--text-main)]'
          : 'text-[var(--text-muted)] hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)]'
      }`}
    >
      <span className="flex min-w-0 items-center gap-1.5 truncate">
        <SvgIcon name="file" className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{node.name}</span>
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


const analyzePromptQuality = (promptText, mode, detail) => {
  if (!promptText) return null;
  
  const hasRules = promptText.toLowerCase().includes('execution rules') || promptText.toLowerCase().includes('agent execution');
  const hasScope = promptText.toLowerCase().includes('current task') || promptText.toLowerCase().includes('out of scope');
  const hasDb = promptText.toLowerCase().includes('database') || promptText.toLowerCase().includes('schema') || promptText.toLowerCase().includes('relation');
  const hasSecurity = promptText.toLowerCase().includes('security') || promptText.toLowerCase().includes('rule') || promptText.toLowerCase().includes('rls');
  const hasVerification = promptText.toLowerCase().includes('verification') || promptText.toLowerCase().includes('test') || promptText.toLowerCase().includes('npm') || promptText.toLowerCase().includes('flutter');

  const grades = {
    architecture: detail === 'compact' ? 'Good' : 'Excellent',
    scope: hasScope && hasRules ? 'Excellent' : hasScope ? 'Good' : 'Fair',
    database: hasDb ? 'Excellent' : 'Fair',
    security: hasSecurity ? 'Excellent' : 'Fair',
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

const TASK_TRANSITIONS = {
  proposed: ['approved', 'rejected'],
  approved: ['working', 'rejected'],
  working: ['review'],
  review: ['done', 'working'],
  done: [],
  rejected: ['proposed'],
};

const TASK_STATUS_META = {
  proposed: { label: 'Proposed', tone: 'warning' },
  approved: { label: 'Approved', tone: 'info' },
  working: { label: 'Working', tone: 'info' },
  review: { label: 'In review', tone: 'warning' },
  done: { label: 'Done', tone: 'success' },
  rejected: { label: 'Rejected', tone: 'error' },
};

const TASK_ACTION_LABELS = {
  approved: 'Approve task',
  working: 'Start work',
  review: 'Submit for review',
  done: 'Accept completion',
  rejected: 'Reject',
  proposed: 'Re-propose',
};

const StatusPill = ({ label, tone = 'neutral' }) => (
  <span
    className="inline-flex w-fit items-center rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap"
    style={{ backgroundColor: `var(--tone-${tone}-bg)`, color: `var(--tone-${tone}-fg)` }}
  >
    {label}
  </span>
);

const formatWorkTime = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  const diff = Date.now() - date.getTime();
  if (diff >= 0 && diff < 60000) return 'Just now';
  if (diff >= 0 && diff < 3600000) return `${Math.max(1, Math.floor(diff / 60000))}m ago`;
  if (diff >= 0 && diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};

const getPlanTitle = (markdown, index) => {
  const heading = String(markdown || '')
    .split('\n')
    .map((line) => line.trim())
    .find((line) => line.startsWith('# '));
  return heading ? heading.replace(/^#\s+/, '').slice(0, 90) : `Implementation plan v${index + 1}`;
};

const renderInlineMarkdown = (text) => String(text).split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean).map((part, idx) => {
  if (part.startsWith('**') && part.endsWith('**')) return <strong key={idx}>{part.slice(2, -2)}</strong>;
  if (part.startsWith('`') && part.endsWith('`')) return <code key={idx} className="rounded bg-[var(--choice-hover)] px-1 py-0.5 font-mono text-[12px]">{part.slice(1, -1)}</code>;
  return <span key={idx}>{part}</span>;
});

const MarkdownView = ({ text }) => {
  const lines = String(text || '').split('\n');
  const blocks = [];
  let listItems = [];
  let listType = null;
  const flushList = () => {
    if (!listItems.length) return;
    const key = `list-${blocks.length}`;
    const Tag = listType === 'ol' ? 'ol' : 'ul';
    blocks.push(
      <Tag key={key} className={`${Tag === 'ol' ? 'list-decimal' : 'list-disc'} space-y-1 pl-5 text-[var(--text-main)]`}>
        {listItems.map((item, idx) => <li key={idx}>{renderInlineMarkdown(item)}</li>)}
      </Tag>
    );
    listItems = [];
    listType = null;
  };

  let i = 0;
  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith('```')) {
      flushList();
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <pre key={`code-${blocks.length}`} className="overflow-x-auto rounded-lg border border-[var(--glass-border)] bg-[var(--code-bg)] p-3 font-mono text-[12px] leading-relaxed text-[var(--text-main)]">
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      continue;
    }
    if (!trimmed) {
      flushList();
      i += 1;
      continue;
    }
    const heading = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (heading) {
      flushList();
      const level = heading[1].length;
      const headingClass = level === 1 ? 'mt-5 text-[18px] font-semibold' : level === 2 ? 'mt-4 text-[15px] font-semibold' : 'mt-3 text-[13px] font-semibold';
      blocks.push(<div key={`heading-${blocks.length}`} className={`${headingClass} text-[var(--text-main)]`}>{renderInlineMarkdown(heading[2])}</div>);
      i += 1;
      continue;
    }
    const bullet = trimmed.match(/^[-*]\s+(.*)$/);
    if (bullet) {
      if (listType && listType !== 'ul') flushList();
      listType = 'ul';
      listItems.push(bullet[1]);
      i += 1;
      continue;
    }
    const numbered = trimmed.match(/^\d+[.)]\s+(.*)$/);
    if (numbered) {
      if (listType && listType !== 'ol') flushList();
      listType = 'ol';
      listItems.push(numbered[1]);
      i += 1;
      continue;
    }
    const quote = trimmed.match(/^>\s?(.*)$/);
    if (quote) {
      flushList();
      blocks.push(<blockquote key={`quote-${blocks.length}`} className="border-l-2 border-[var(--glass-border)] pl-3 text-[var(--text-muted)]">{renderInlineMarkdown(quote[1])}</blockquote>);
      i += 1;
      continue;
    }
    flushList();
    const paragraph = [trimmed];
    i += 1;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (!next || next.startsWith('```') || /^(#{1,6})\s+/.test(next) || /^[-*]\s+/.test(next) || /^\d+[.)]\s+/.test(next) || /^>\s?/.test(next)) break;
      paragraph.push(next);
      i += 1;
    }
    blocks.push(<p key={`para-${blocks.length}`} className="text-[var(--text-main)]">{renderInlineMarkdown(paragraph.join(' '))}</p>);
  }
  flushList();
  return <div className="space-y-2 text-[13px] leading-relaxed">{blocks}</div>;
};

const agentInstruction = (agent) => {
  if (!agent) return '';
  return `You are ${agent.name}, the ${agent.role} in an AI product team. ${agent.summary} Speak from this role, refer to concrete trade-offs, and end with the single most useful next question or action. You are one participant in a project room; do not claim to have completed work you have not done.`;
};

export default function VibeHatchWizard() {
  // Theme state
  const [theme, setTheme] = useState('dark');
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
  const [compilingProjects, setCompilingProjects] = useState({});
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
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [handoffCopied, setHandoffCopied] = useState(false);
  const [outputFormat, setOutputFormat] = useState('standard');
  const [promptMode, setPromptMode] = useState('new_project');
  const [promptDetail, setPromptDetail] = useState('balanced');
  const [agentType, setAgentType] = useState('generic');

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
  const [byokRequestsToday, setByokRequestsToday] = useState(0);
  const [byokSafetyBudget, setByokSafetyBudget] = useState(50);
  const [byokTokensToday, setByokTokensToday] = useState(0);
  const [byokTokenBudget, setByokTokenBudget] = useState(100000);

  // Workspace navigation and work queue state
  const [activeView, setActiveView] = useState('work');
  const [workFilter, setWorkFilter] = useState('all');
  const [selectedWorkItem, setSelectedWorkItem] = useState(null);
  const [workData, setWorkData] = useState({ memory: '', tasks: [] });
  const [workStorageError, setWorkStorageError] = useState('');
  const [isNewTaskOpen, setIsNewTaskOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCriteria, setNewTaskCriteria] = useState('');
  const [newTaskOwner, setNewTaskOwner] = useState('kai');
  const [decisionModalOpen, setDecisionModalOpen] = useState(false);
  const [decisionTitle, setDecisionTitle] = useState('');
  const [quickProvider, setQuickProvider] = useState('google');
  const [quickKey, setQuickKey] = useState('');
  const [quickError, setQuickError] = useState('');
  const [isQuickConnecting, setIsQuickConnecting] = useState(false);
  const [workspaceLoaded, setWorkspaceLoaded] = useState(false);
  const [workspaceStorageError, setWorkspaceStorageError] = useState('');
  const [modelHealth, setModelHealth] = useState({});
  const [testingModels, setTestingModels] = useState({});
  const [isTestingAll, setIsTestingAll] = useState(false);

  // Plan detail uses the existing document viewer tabs
  const [activePreviewTab, setActivePreviewTab] = useState('spec');
  const [planViewMode, setPlanViewMode] = useState('rendered');
  const [selectedFile, setSelectedFile] = useState(null);
  const [openFolders, setOpenFolders] = useState({});

  // Time-of-day greeting
  const [greeting, setGreeting] = useState("Good morning");

  const [lastResponseTokens, setLastResponseTokens] = useState(null);
  const messagesEndRef = useRef(null);
  const composerInputRef = useRef(null);
  const wasConnectedRef = useRef(false);
  const activeFolderRef = useRef(activeFolder);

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

  useEffect(() => {
    activeFolderRef.current = activeFolder;
  }, [activeFolder]);

  // Restore projects, chats, and plan versions from this browser.
  useEffect(() => {
    try {
      const raw = localStorage.getItem('vibe_hatch_workspace_v1');
      if (raw) {
        const saved = JSON.parse(raw);
        if (Array.isArray(saved.folders) && saved.folders.length) {
          const restoredFolders = saved.folders;
          const restoredActive = typeof saved.activeFolder === 'string' && restoredFolders.includes(saved.activeFolder)
            ? saved.activeFolder
            : restoredFolders[0];
          const restoredChats = saved.folderChats && typeof saved.folderChats === 'object' ? saved.folderChats : {};
          const restoredVersions = saved.folderVersions && typeof saved.folderVersions === 'object' ? saved.folderVersions : {};
          const restoredIndexes = saved.folderVersionIdx && typeof saved.folderVersionIdx === 'object' ? saved.folderVersionIdx : {};
          setFolders(restoredFolders);
          setActiveFolder(restoredActive);
          activeFolderRef.current = restoredActive;
          setFolderChats(restoredChats);
          setFolderVersions(restoredVersions);
          setFolderVersionIdx(restoredIndexes);
          setConversation(restoredChats[restoredActive] || [
            { role: 'assistant', content: `Welcome to ${restoredActive}. Tell the team what outcome you want to build.` }
          ]);
          setVersions(restoredVersions[restoredActive] || []);
          setCurrentVersionIdx(restoredIndexes[restoredActive] ?? -1);
        }
      }
    } catch {
      setWorkspaceStorageError('Saved workspace could not be loaded.');
    } finally {
      setWorkspaceLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!workspaceLoaded) return;
    const snapshot = {
      folders,
      activeFolder,
      folderChats: { ...folderChats, [activeFolder]: conversation },
      folderVersions: { ...folderVersions, [activeFolder]: versions },
      folderVersionIdx: { ...folderVersionIdx, [activeFolder]: currentVersionIdx },
    };
    try {
      localStorage.setItem('vibe_hatch_workspace_v1', JSON.stringify(snapshot));
      setWorkspaceStorageError('');
    } catch {
      setWorkspaceStorageError('Could not save workspace. Browser storage may be full.');
    }
  }, [workspaceLoaded, folders, activeFolder, conversation, folderChats, versions, folderVersions, currentVersionIdx, folderVersionIdx]);

  // Project memory and tasks live inside the existing browser-local work record.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(`vibe_hatch_work_${encodeURIComponent(activeFolder)}`) || 'null');
      if (saved && typeof saved.memory === 'string' && Array.isArray(saved.tasks)) {
        setWorkData({ memory: saved.memory, tasks: saved.tasks });
      } else {
        setWorkData({ memory: '', tasks: [] });
      }
      setWorkStorageError('');
    } catch {
      setWorkData({ memory: '', tasks: [] });
      setWorkStorageError('Saved workspace could not be loaded.');
    }
  }, [activeFolder]);

  useEffect(() => {
    const taskLines = workData.tasks
      .map((task) => `${task.title} — ${task.owner}, ${task.status}. Acceptance: ${task.criteria}`)
      .join('\n');
    setProjectContext(`Project memory (user-maintained context):\n${workData.memory}\n\nTasks:\n${taskLines}`);
  }, [workData]);

  const activeAgent = STUDIO_AGENTS.find((agent) => agent.id === activeAgentId) || STUDIO_AGENTS[0];
  const leadAgent = STUDIO_AGENTS.find((agent) => agent.id === 'atlas') || STUDIO_AGENTS[0];
  // Live-fetched provider models when available; built-in presets are only a fallback.
  const effectiveModels = (providerId) => (liveModels[providerId]?.length ? liveModels[providerId] : (PROVIDER_MODELS[providerId] || []));
  const isCompiling = Boolean(compilingProjects[activeFolder]);
  const activeRoleAssignment = roleAssignments[activeAgent.id] || { provider, modelId };
  const activeRoleProvider = activeRoleAssignment.provider || provider;
  const activeRoleModelId = activeRoleAssignment.modelId || modelId;
  const connectedRoleCount = STUDIO_AGENTS.filter((agent) => {
    const assignment = roleAssignments[agent.id];
    return assignment?.provider === 'ollama' || Boolean(customKeys[assignment?.provider]);
  }).length;

  useEffect(() => {
    if (!wasConnectedRef.current && connectedRoleCount > 0) {
      composerInputRef.current?.focus();
    }
    wasConnectedRef.current = connectedRoleCount > 0;
  }, [connectedRoleCount]);

  const connectedAssignments = STUDIO_AGENTS
    .map((agent) => roleAssignments[agent.id])
    .filter((assignment) => assignment && (assignment.provider === 'ollama' || Boolean(customKeys[assignment.provider])));
  const connectedModelCount = new Set(connectedAssignments.map((assignment) => `${assignment.provider}:${assignment.modelId}`)).size;
  const connectedProviderCount = new Set(connectedAssignments.map((assignment) => assignment.provider)).size;
  const getRoleModelLabel = (agentId) => {
    const assignment = roleAssignments[agentId];
    const model = effectiveModels(assignment?.provider).find((item) => item.id === assignment?.modelId);
    return model?.name || assignment?.modelId || 'Not assigned';
  };
  const studioNudge = [systemNudge, agentInstruction(activeAgent), projectContext].filter(Boolean).join('\n\n');

  const recordDecision = () => {
    setDecisionTitle('');
    setDecisionModalOpen(true);
  };

  const submitDecision = (event) => {
    event.preventDefault();
    const title = decisionTitle.trim();
    if (!title) return;
    const nextDecision = {
      id: `${Date.now()}`,
      title,
      owner: activeAgent.name,
      createdAt: new Date().toLocaleDateString(),
    };
    setDecisions((current) => {
      const updated = [nextDecision, ...current].slice(0, 8);
      localStorage.setItem(`vibe_hatch_decisions_${encodeURIComponent(activeFolder)}`, JSON.stringify(updated));
      return updated;
    });
    setDecisionModalOpen(false);
    setDecisionTitle('');
    setSelectedWorkItem({ type: 'decision', id: nextDecision.id });
  };

  const updateWorkData = (updater) => {
    const next = typeof updater === 'function' ? updater(workData) : updater;
    try {
      localStorage.setItem(`vibe_hatch_work_${encodeURIComponent(activeFolder)}`, JSON.stringify(next));
      setWorkStorageError('');
    } catch {
      setWorkStorageError('Could not save workspace. Browser storage may be full.');
    }
    setWorkData(next);
  };

  const createTask = (event) => {
    event.preventDefault();
    if (!newTaskTitle.trim() || !newTaskCriteria.trim()) return;
    const task = {
      id: (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}`,
      title: newTaskTitle.trim(),
      criteria: newTaskCriteria.trim(),
      owner: newTaskOwner,
      status: 'proposed',
      history: [{ status: 'proposed', at: new Date().toISOString() }],
    };
    updateWorkData((current) => ({ ...current, tasks: [...current.tasks, task] }));
    setNewTaskTitle('');
    setNewTaskCriteria('');
    setIsNewTaskOpen(false);
    setSelectedWorkItem({ type: 'task', id: task.id });
  };

  const updateTaskStatus = (taskId, status) => {
    updateWorkData((current) => ({
      ...current,
      tasks: current.tasks.map((task) => (
        task.id === taskId
          ? { ...task, status, history: [...(task.history || []), { status, at: new Date().toISOString() }] }
          : task
      )),
    }));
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
    if (PROVIDER_LABELS[savedProvider]) {
      setQuickProvider(savedProvider);
      setQuickKey(loadedKeys[savedProvider] || '');
    }
    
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
    setSelectedWorkItem(null);
    setConversation(folderChats[targetFolder] || [
      { role: 'assistant', content: `Welcome to ${targetFolder}. Tell the team what outcome you want to build.` }
    ]);
    setVersions(folderVersions[targetFolder] || []);
    setCurrentVersionIdx(folderVersionIdx[targetFolder] ?? -1);
    setIsSidebarOpen(false);
  };

  const handleAddFolder = () => {
    const name = prompt("Name your new project:");
    if (name && name.trim()) {
      const folderName = name.trim();
      if (!folders.includes(folderName)) {
        const newGreeting = [
          { role: 'assistant', content: `Welcome to ${folderName}. Tell the team what outcome you want to build.` }
        ];
        setFolders(prev => [...prev, folderName]);
        setFolderChats(prev => ({
          ...prev,
          [activeFolder]: conversation,
          [folderName]: newGreeting,
        }));
        setFolderVersions(prev => ({
          ...prev,
          [activeFolder]: versions,
          [folderName]: []
        }));
        setFolderVersionIdx(prev => ({
          ...prev,
          [activeFolder]: currentVersionIdx,
          [folderName]: -1
        }));
        setActiveFolder(folderName);
        setSelectedWorkItem(null);
        setConversation(newGreeting);
        setVersions([]);
        setCurrentVersionIdx(-1);
        setIsSidebarOpen(false);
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
    setSelectedWorkItem(null);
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

  const assignProviderToAllRoles = (providerId, nextModelId) => {
    const assignments = Object.fromEntries(
      STUDIO_AGENTS.map((agent) => [agent.id, { provider: providerId, modelId: nextModelId }])
    );
    setRoleAssignments(assignments);
    localStorage.setItem('vibe_hatch_role_assignments', JSON.stringify(assignments));
    setActiveAgentId('atlas');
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
    if (trimmedInput || provider === 'ollama') {
      if (connectedRoleCount === 0) {
        const nextModel = modelId || effectiveModels(provider)[0]?.id || '';
        if (nextModel) assignProviderToAllRoles(provider, nextModel);
      }
      if (trimmedInput) fetchLiveModels(provider, trimmedInput);
    }
    setIsModalOpen(false);
  };

  const testModelHealth = async ({ provider: targetProvider, modelId: targetModelId, apiKey }) => {
    const key = `${targetProvider}:${targetModelId}`;
    if (!targetProvider || !targetModelId) return;
    if (targetProvider !== 'ollama' && !apiKey) {
      setModelHealth((current) => ({
        ...current,
        [key]: { status: 'error', error: 'Connect this provider key before testing.' },
      }));
      return;
    }
    setTestingModels((current) => ({ ...current, [key]: true }));
    setModelHealth((current) => ({ ...current, [key]: { status: 'testing' } }));
    try {
      const response = await fetch('/api/model-health', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: targetProvider,
          modelId: targetModelId,
          apiKey: targetProvider === 'ollama' ? null : apiKey,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'The model test failed.');
      setModelHealth((current) => ({
        ...current,
        [key]: data.ok
          ? { status: 'ok', latencyMs: data.latencyMs }
          : { status: 'error', error: data.error || 'The model test failed.' },
      }));
    } catch (error) {
      setModelHealth((current) => ({
        ...current,
        [key]: { status: 'error', error: error.message || 'The model test failed.' },
      }));
    } finally {
      setTestingModels((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
    }
  };

  const testAllModels = async () => {
    if (isTestingAll) return;
    const seen = new Set();
    const targets = STUDIO_AGENTS
      .map((agent) => roleAssignments[agent.id])
      .filter((assignment) => assignment?.modelId && (assignment.provider === 'ollama' || Boolean(customKeys[assignment.provider])))
      .filter((assignment) => {
        const key = `${assignment.provider}:${assignment.modelId}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    if (!targets.length) return;
    setIsTestingAll(true);
    try {
      await Promise.all(targets.map((assignment) => testModelHealth({
        provider: assignment.provider,
        modelId: assignment.modelId,
        apiKey: customKeys[assignment.provider] || null,
      })));
    } finally {
      setIsTestingAll(false);
    }
  };

  const handleQuickConnect = async (event) => {
    event.preventDefault();
    if (isQuickConnecting) return;
    const targetProvider = quickProvider;
    const key = quickKey.trim();
    if (targetProvider !== 'ollama' && !key) {
      setQuickError('Paste your API key to continue.');
      return;
    }

    setQuickError('');
    setIsQuickConnecting(true);
    try {
      const updatedKeys = { ...customKeys };
      if (key) {
        updatedKeys[targetProvider] = key;
        localStorage.setItem(`vibe_hatch_key_${targetProvider}`, key);
      } else {
        delete updatedKeys[targetProvider];
        localStorage.removeItem(`vibe_hatch_key_${targetProvider}`);
      }

      setCustomKeys(updatedKeys);
      setProvider(targetProvider);
      setTempKeyInput(key);

      const models = await fetchLiveModels(targetProvider, key || '');
      const fallbackModels = liveModels[targetProvider]?.length
        ? liveModels[targetProvider]
        : (PROVIDER_MODELS[targetProvider] || []);
      const chosenModel = models?.[0]?.id || fallbackModels[0]?.id || '';
      if (!chosenModel) {
        throw new Error('No model is available for this provider. Open AI setup to choose one manually.');
      }

      setModelId(chosenModel);
      localStorage.setItem('vibe_hatch_provider', targetProvider);
      localStorage.setItem('vibe_hatch_model_id', chosenModel);
      assignProviderToAllRoles(targetProvider, chosenModel);
      setErrorMessage('');
      setQuickKey('');
    } catch (error) {
      setQuickError(error.message || 'Could not connect this provider.');
    } finally {
      setIsQuickConnecting(false);
    }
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

  const appendMessageForProject = (project, message) => {
    if (activeFolderRef.current === project) {
      setConversation((current) => [...current, message]);
    } else {
      setFolderChats((current) => ({
        ...current,
        [project]: [...(current[project] || []), message],
      }));
    }
  };

  const handleSendMessage = async (e, directText = null) => {
    if (e) e.preventDefault();
    const projectAtStart = activeFolder;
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

      appendMessageForProject(projectAtStart, { role: 'assistant', agentId: activeAgent.id, provider: activeRoleProvider, modelId: activeRoleModelId, content: data.result });
      
      if (data.usage) {
        const totalUsed = data.usage.totalTokens || 0;
        if (activeFolderRef.current === projectAtStart) setLastResponseTokens(totalUsed);
        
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
      if (activeFolderRef.current === projectAtStart) setErrorMessage(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCouncilRound = async (directQuestion = null) => {
    const projectAtStart = activeFolder;
    const question = String(directQuestion ?? chatInput).trim();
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
          appendMessageForProject(projectAtStart, { role: 'assistant', agentId: reply.roleId, provider: reply.provider, modelId: reply.modelId, councilRound: event.round, content: reply.content });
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
      councilMessages.forEach((message) => appendMessageForProject(projectAtStart, message));
      if (activeFolderRef.current === projectAtStart) setActiveAgentId('atlas');
      const failureNotes = [];
      if (Array.isArray(data.failures) && data.failures.length) {
        failureNotes.push(`${data.failures.map((failure) => failure.name || failure.roleId).join(', ')} could not respond and were skipped.`);
      }
      if (!data.summary) failureNotes.push('The council summary could not be generated.');
      if (failureNotes.length && activeFolderRef.current === projectAtStart) setErrorMessage(failureNotes.join(' '));
    } catch (error) {
      if (activeFolderRef.current === projectAtStart) {
        setErrorMessage(error.message);
        setChatInput(question);
      }
    } finally {
      setIsCouncilLoading(false);
    }
  };

  const requestImplementationPlan = async (revision) => {
    const projectAtStart = activeFolder;
    if (compilingProjects[projectAtStart]) return;
    const apiKey = customKeys[activeRoleProvider];
    if (activeRoleProvider !== 'ollama' && !apiKey) {
      setErrorMessage('Connect the selected role’s provider before generating a plan.');
      setIsModalOpen(true);
      return;
    }

    const baseVersions = versions;
    const transcript = conversation.map((message) => {
      const agent = STUDIO_AGENTS.find(({ id }) => id === message.agentId);
      const stage = message.isSummary ? 'Council decision'
        : message.councilRound === 'cross' ? 'Cross-examination'
        : message.councilRound === 'initial' ? 'Initial view' : '';
      const speaker = message.role === 'user' ? 'Founder' : agent?.name || 'Team';
      return [speaker, stage, message.content].filter(Boolean).join('\n');
    }).join('\n\n');
    const recordedDecisions = decisions.map(({ title }) => '- ' + title).join('\n');
    const context = [
      'Project: ' + projectAtStart,
      projectContext,
      selectedStack.length > 0 ? 'Selected technologies: ' + selectedStack.join(', ') : '',
      runRedTeam ? 'Include a security and performance review in the risks section.' : '',
      'Recorded decisions:\n' + (recordedDecisions || 'None recorded.'),
      'Conversation:\n' + transcript,
    ].filter(Boolean).join('\n\n');

    setCompilingProjects((current) => ({ ...current, [projectAtStart]: true }));
    if (activeFolderRef.current === projectAtStart) {
      setErrorMessage('');
      setActivePreviewTab('spec');
    }

    try {
      const res = await fetch('/api/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'implementation_plan',
          provider: activeRoleProvider,
          modelId: activeRoleModelId,
          customApiKey: apiKey || null,
          context,
          ...revision,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not write the implementation plan.');
      if (typeof data.result !== 'string' || !data.result.trim()) {
        throw new Error('The selected model returned an empty implementation plan.');
      }

      const newIndex = baseVersions.length;
      const newVersions = [...baseVersions, data.result];
      setFolderVersions((current) => ({
        ...current,
        [projectAtStart]: [...(current[projectAtStart] ?? baseVersions), data.result],
      }));
      setFolderVersionIdx((current) => ({ ...current, [projectAtStart]: newIndex }));

      const totalUsed = data.usage?.totalTokens || 0;
      if (apiKey) {
        const today = new Date().toISOString().split('T')[0];
        const nextTokens = byokTokensToday + totalUsed;
        const nextCount = byokRequestsToday + 1;
        setByokTokensToday(nextTokens);
        setByokRequestsToday(nextCount);
        localStorage.setItem('vibe_hatch_byok_token_usage', JSON.stringify({ date: today, count: nextTokens }));
        localStorage.setItem('vibe_hatch_byok_usage', JSON.stringify({ date: today, count: nextCount }));
      }

      // Apply the result to the initiating project only. A delayed response
      // must never rewrite the project the user switched to in the meantime.
      if (activeFolderRef.current === projectAtStart) {
        setVersions(newVersions);
        setCurrentVersionIdx(newIndex);
        setSelectedWorkItem({ type: 'plan' });
        if (data.usage) setLastResponseTokens(totalUsed);
        if (revision) setRefinementInput((current) => current.trim() === revision.refinement ? '' : current);
      }
    } catch (err) {
      if (activeFolderRef.current === projectAtStart) setErrorMessage(err.message);
    } finally {
      setCompilingProjects((current) => {
        const next = { ...current };
        delete next[projectAtStart];
        return next;
      });
    }
  };

  const handleHatchPrompt = () => {
    if (!decisions.length) {
      setErrorMessage('Record a decision before generating an implementation plan.');
      return;
    }
    if (!conversation.some(({ role }) => role === 'user') && !projectContext.trim() && !decisions.length) {
      setErrorMessage('Add some project context before generating a plan.');
      return;
    }
    return requestImplementationPlan();
  };

  const handleRefinePrompt = (event) => {
    event.preventDefault();
    const refinement = refinementInput.trim();
    if (!refinement || !currentPromptContent) return;
    return requestImplementationPlan({ existingPlan: currentPromptContent, refinement });
  };

  const calculateTokenStats = (text) => {
    if (!text) return { compiled: 0, saved: 0, dollars: "0.00" };
    const compiledTokens = Math.round(text.length / 4);
    const saved = Math.round(compiledTokens * 2.8 + 300);
    const dollars = (saved / 1000 * 0.015).toFixed(2);
    return { compiled: compiledTokens, saved, dollars };
  };

  const getApiKeyLink = (targetProvider = provider) => {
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
    return links[targetProvider] || "#";
  };

  const getKeyPlaceholder = (targetProvider) => {
    if (targetProvider === 'ollama') return 'No key needed (localhost)';
    if (targetProvider === 'google') return 'Paste key (e.g., AIzaSy...)';
    if (targetProvider === 'anthropic') return 'Paste key (e.g., sk-ant-...)';
    if (targetProvider === 'openrouter') return 'Paste key (e.g., sk-or-v1-...)';
    return 'Paste key (e.g., sk-...)';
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
    link.download = 'vibe-hatch-implementation-plan.md';
    link.click();
    URL.revokeObjectURL(url);
  };

  const copyOpenCodeHandoff = async () => {
    try {
      await navigator.clipboard.writeText(buildStructuredHandoff(activeFolder, decisions, conversation, projectContext));
      setHandoffCopied(true);
      setTimeout(() => setHandoffCopied(false), 2000);
    } catch {
      setErrorMessage('Clipboard copy was blocked by the browser. Use “Download decision handoff (.md)” instead.');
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
  const isChatFresh = conversation.length <= 1 && !conversation.some((message) => message.role === 'user');

  // Work queue derived from this project's plans, decisions, and tasks.
  const workItems = [
    ...versions.map((markdown, idx) => ({
      key: `plan-${idx}`,
      type: 'plan',
      typeLabel: 'Plan',
      id: `PLAN-${String(idx + 1).padStart(2, '0')}`,
      title: getPlanTitle(markdown, idx),
      status: idx === currentVersionIdx ? 'Current' : 'Checkpoint',
      tone: idx === currentVersionIdx ? 'info' : 'neutral',
      owner: 'Team',
      updated: '—',
      bucket: 'in-progress',
      order: versions.length - idx,
      select: () => {
        setCurrentVersionIdx(idx);
        setSelectedFile(null);
        setActivePreviewTab('spec');
        setSelectedWorkItem({ type: 'plan' });
      },
    })),
    ...decisions.map((decision, idx) => ({
      key: `decision-${decision.id}`,
      type: 'decision',
      typeLabel: 'Decision',
      id: `DEC-${String(decisions.length - idx).padStart(2, '0')}`,
      title: decision.title,
      status: 'Recorded',
      tone: 'success',
      owner: decision.owner || 'Team',
      updated: formatWorkTime(decision.createdAt),
      bucket: 'done',
      order: decisions.length - idx,
      select: () => setSelectedWorkItem({ type: 'decision', id: decision.id }),
    })),
    ...workData.tasks.map((task, idx) => {
      const meta = TASK_STATUS_META[task.status] || { label: task.status, tone: 'neutral' };
      const lastHistory = task.history?.[task.history.length - 1];
      return {
        key: `task-${task.id}`,
        type: 'task',
        typeLabel: 'Task',
        id: `TASK-${String(idx + 1).padStart(2, '0')}`,
        title: task.title,
        status: meta.label,
        tone: meta.tone,
        owner: task.owner ? task.owner[0].toUpperCase() + task.owner.slice(1) : 'Unassigned',
        updated: formatWorkTime(lastHistory?.at),
        bucket: ['proposed', 'review', 'rejected'].includes(task.status) ? 'needs-you' : task.status === 'done' ? 'done' : 'in-progress',
        order: idx + 1,
        select: () => setSelectedWorkItem({ type: 'task', id: task.id }),
      };
    }),
  ];
  const viewType = activeView === 'decisions' ? 'decision' : activeView === 'plans' ? 'plan' : activeView === 'tasks' ? 'task' : null;
  const bucketOrder = { 'needs-you': 0, 'in-progress': 1, done: 2 };
  const viewWorkItems = workItems
    .filter((item) => !viewType || item.type === viewType)
    .filter((item) => workFilter === 'all' || item.bucket === workFilter)
    .sort((a, b) => bucketOrder[a.bucket] - bucketOrder[b.bucket] || b.order - a.order);
  const needsYouCount = workItems.filter((item) => item.bucket === 'needs-you').length;
  const isFreshWork = activeView === 'work' && isChatFresh && workItems.length === 0;

  const selectedDecision = selectedWorkItem?.type === 'decision'
    ? decisions.find((decision) => decision.id === selectedWorkItem.id)
    : null;
  const selectedTask = selectedWorkItem?.type === 'task'
    ? workData.tasks.find((task) => task.id === selectedWorkItem.id)
    : null;
  const showPlanDetail = selectedWorkItem?.type === 'plan' && versions.length > 0;
  const detailOpen = Boolean(selectedDecision || selectedTask || showPlanDetail);
  const handoffMarkdown = buildStructuredHandoff(activeFolder, decisions, conversation, projectContext);

  const renderComposer = (showStarters = false) => (
    <div className="w-full">
      {showStarters && (
        <div className="mb-3 flex flex-wrap gap-2">
          {DECISION_STARTERS.map((bp) => (
            <button
              key={bp.label}
              type="button"
              disabled={isLoading || isCouncilLoading}
              title={connectedRoleCount ? 'Ask the full council with this prompt' : bp.label}
              onClick={() => {
                if (connectedRoleCount > 0) {
                  if (activeView !== 'team') setActiveView('team');
                  handleCouncilRound(bp.prompt);
                } else {
                  setChatInput(bp.prompt);
                  window.requestAnimationFrame(() => composerInputRef.current?.focus());
                }
              }}
              className="rounded-lg border border-[var(--input-border)] bg-[var(--choice-bg)] px-3 py-1.5 text-[12px] text-[var(--text-muted)] transition-colors hover:border-[var(--text-dim)] hover:text-[var(--text-main)] disabled:cursor-wait disabled:opacity-50"
            >
              {bp.label}
            </button>
          ))}
        </div>
      )}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (isCouncilLoading) return;
          if (activeView !== 'team') setActiveView('team');
          handleSendMessage();
        }}
        className="rounded-xl border border-[var(--input-border)] bg-[var(--bg-surface)] p-3 focus-within:border-[var(--accent-text)]"
      >
        <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <AgentAvatar agentId={activeAgent.id} size={26} />
            <div className="min-w-0 text-[12px] text-[var(--text-muted)]">
              <span className="font-medium text-[var(--text-main)]">To {activeAgent.name}</span>
              <span className="ml-2 [overflow-wrap:anywhere]">{getRoleModelLabel(activeAgent.id)}</span>
            </div>
          </div>
          <span className={`rounded-full px-2 py-0.5 text-[11px] ${connectedRoleCount ? 'bg-[var(--tone-success-bg)] text-[var(--tone-success-fg)]' : 'bg-[var(--tone-warning-bg)] text-[var(--tone-warning-fg)]'}`}>
            {connectedRoleCount ? `${connectedRoleCount} of 4 roles ready` : 'No roles connected'}
          </span>
        </div>
        <textarea
          ref={composerInputRef}
          aria-label="Discussion message"
          rows={detailOpen ? 1 : 2}
          className="block w-full resize-none bg-transparent text-[15px] leading-relaxed text-[var(--text-main)] outline-none placeholder:text-[var(--text-dim)] md:text-[14px]"
          placeholder={isChatFresh ? 'Describe an idea or decision for your team…' : 'Continue the discussion…'}
          value={chatInput}
          onChange={(event) => setChatInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              event.currentTarget.form.requestSubmit();
            }
          }}
          disabled={isLoading || isCouncilLoading}
        />
        <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-[var(--input-border)] pt-2.5">
          <div className="flex flex-wrap gap-1" aria-label="Message recipient" role="group">
            {STUDIO_AGENTS.map((agent) => {
              const isActive = activeAgentId === agent.id;
              return (
                <button
                  key={agent.id}
                  type="button"
                  data-agent={agent.id}
                  aria-pressed={isActive}
                  title={getRoleModelLabel(agent.id)}
                  onClick={() => setActiveAgentId(agent.id)}
                  style={isActive ? {
                    backgroundColor: 'var(--agent-bg)',
                    borderColor: 'var(--agent-border)',
                    color: 'var(--agent-fg)',
                  } : undefined}
                  className={`flex items-center gap-1.5 rounded-md border px-2 py-1 text-[12px] transition-colors ${isActive ? 'font-medium' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                >
                  <AgentAvatar agentId={agent.id} size={18} />
                  {agent.name}
                </button>
              );
            })}
          </div>
          <div className="ml-auto flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={!chatInput.trim() || isLoading || isCouncilLoading}
              className="rounded-lg border border-[var(--input-border)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--text-main)] transition-colors hover:bg-[var(--choice-hover)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              Send to {activeAgent.name}
            </button>
            <button
              type="button"
              onClick={() => {
                if (activeView !== 'team') setActiveView('team');
                handleCouncilRound();
              }}
              disabled={!chatInput.trim() || isLoading || isCouncilLoading || !connectedRoleCount}
              className="rounded-lg bg-[var(--accent-solid-bg)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--accent-solid-fg)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
            >
              {isCouncilLoading ? 'Consulting…' : 'Ask council'}
              <span className="ml-1 text-[11px] font-normal opacity-70">
                {connectedRoleCount ? `up to ${2 * connectedRoleCount + 1} requests` : '0 connected'}
              </span>
            </button>
          </div>
          {!connectedRoleCount && (
            <button
              type="button"
              onClick={() => { setSettingsView('connection'); setIsModalOpen(true); }}
              className="text-[12px] text-[var(--accent-text)] underline underline-offset-2"
            >
              Connect a provider
            </button>
          )}
        </div>
      </form>
    </div>
  );

  const renderQuickConnect = () => (
    <div className="mx-auto w-full max-w-3xl rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--text-muted)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-text)]" />
        <span>Quick start</span>
      </div>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
        Connect one AI provider to start
      </h2>
      <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-[var(--text-muted)]">
        Add one key. We’ll assign that model to all four roles so you can ask your first question right away. Keys stay in this browser and are only sent for requests you start.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {STUDIO_AGENTS.map((agent) => (
          <span key={agent.id} className="inline-flex items-center gap-2 rounded-lg border border-[var(--glass-border)] bg-[var(--choice-bg)] px-2.5 py-1.5 text-[12px]">
            <AgentAvatar agentId={agent.id} size={22} />
            <span className="font-medium" data-agent={agent.id} style={{ color: 'var(--agent-fg)' }}>{agent.name}</span>
            <span className="text-[var(--text-muted)]">{agent.role}</span>
          </span>
        ))}
      </div>

      <form onSubmit={handleQuickConnect} className="mt-5 space-y-4">
        <div className="grid gap-3 md:grid-cols-[210px_minmax(0,1fr)]">
          <label className="space-y-1.5">
            <span className="block text-[12px] font-medium text-[var(--text-main)]">Provider</span>
            <select
              aria-label="Provider"
              value={quickProvider}
              onChange={(event) => {
                const nextProvider = event.target.value;
                setQuickProvider(nextProvider);
                setQuickKey(customKeys[nextProvider] || '');
                setQuickError('');
              }}
              className="liquid-input text-[13px]"
            >
              {Object.entries(PROVIDER_LABELS).map(([id, label]) => (
                <option key={id} value={id}>{label}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1.5">
            <span className="block text-[12px] font-medium text-[var(--text-main)]">API key</span>
            <input
              type={quickProvider === 'ollama' ? 'text' : 'password'}
              disabled={quickProvider === 'ollama'}
              aria-label="API key"
              value={quickProvider === 'ollama' ? '' : quickKey}
              onChange={(event) => setQuickKey(event.target.value)}
              placeholder={getKeyPlaceholder(quickProvider)}
              className="liquid-input font-mono text-[12px] disabled:opacity-60"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-[12px]">
            {quickProvider !== 'ollama' ? (
              <a
                href={getApiKeyLink(quickProvider)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get your ${PROVIDER_LABELS[quickProvider] || quickProvider} API key (opens in a new tab)`}
                className="text-[var(--accent-text)] underline underline-offset-2"
              >
                Get your API key here ↗
              </a>
            ) : (
              <span className="text-[var(--text-muted)]">No key needed for local Ollama.</span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => { setSettingsView('connection'); setIsModalOpen(true); }}
              className="px-2.5 py-1.5 text-[12px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)]"
            >
              More providers & role models
            </button>
            <button
              type="submit"
              disabled={isQuickConnecting || (quickProvider !== 'ollama' && !quickKey.trim())}
              className="rounded-lg bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-[12px] font-medium text-[var(--btn-primary-fg)] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-45"
            >
              {isQuickConnecting ? 'Connecting…' : 'Connect and start'}
            </button>
          </div>
        </div>
        {quickError && <p role="alert" className="text-[12px] text-[var(--tone-error-fg)]">{quickError}</p>}
      </form>
    </div>
  );

  const renderTeamRoom = () => (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--glass-border)] px-4 py-3 md:px-8">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <AgentAvatar agentId={leadAgent.id} size={24} />
          <span className="text-[13px] font-medium">Team room</span>
          <span className="text-[12px] text-[var(--text-muted)]">· {leadAgent.name} leads</span>
          {connectedRoleCount > 0 && (
            <button
              type="button"
              onClick={() => { setSettingsView('team'); setIsModalOpen(true); }}
              title="Open team roles to review assignments"
              className={`rounded-full border px-2 py-0.5 text-[11px] transition-colors ${connectedModelCount <= 1 ? 'border-transparent bg-[var(--tone-warning-bg)] text-[var(--tone-warning-fg)]' : 'border-[var(--glass-border)] text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
            >
              {connectedModelCount} model{connectedModelCount === 1 ? '' : 's'}
              {connectedProviderCount > 1 ? ` · ${connectedProviderCount} providers` : ''}
              {connectedModelCount <= 1 ? ' · all roles share one' : ''}
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {versions.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setCurrentVersionIdx(versions.length - 1);
                setSelectedFile(null);
                setActivePreviewTab('spec');
                setSelectedWorkItem({ type: 'plan' });
              }}
              className="rounded-lg border border-[var(--input-border)] px-2.5 py-1.5 text-[12px] text-[var(--text-main)] transition-colors hover:bg-[var(--choice-hover)]"
            >
              View plan
            </button>
          )}
          <button
            type="button"
            onClick={handleHatchPrompt}
            disabled={isCompiling || !connectedRoleCount || !decisions.length}
            title={!decisions.length ? 'Record a decision before generating a plan' : 'Generate implementation plan'}
            className="rounded-lg border border-[var(--input-border)] px-2.5 py-1.5 text-[12px] text-[var(--text-main)] transition-colors hover:bg-[var(--choice-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isCompiling ? 'Generating plan…' : 'Generate plan'}
          </button>
          <button
            type="button"
            onClick={() => setIsStackDrawerOpen(true)}
            className="rounded-lg px-2.5 py-1.5 text-[12px] text-[var(--text-muted)] transition-colors hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)]"
          >
            Room settings
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-5 md:px-8">
        <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col">
          {isChatFresh ? (
            !connectedRoleCount ? (
              <div className="mt-auto py-4">{renderQuickConnect()}</div>
            ) : (
              <div className="mt-auto py-4">
                <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--text-muted)]">
                  <AgentAvatar agentId={leadAgent.id} size={22} />
                  <span>{leadAgent.name} is leading this session</span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                  What should the team help decide?
                </h2>
                <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-[var(--text-muted)]">
                  Bring a product idea, a technical trade-off, or a problem. Your AI team will turn it into a clear next move.
                </p>
              </div>
            )
          ) : (
            <div className="space-y-5 pb-4">
              {conversation.map((msg, idx) => {
                const messageAgent = STUDIO_AGENTS.find((agent) => agent.id === msg.agentId);
                const isUser = msg.role === 'user';
                const phase = msg.isSummary ? 'Council decision'
                  : msg.councilRound === 'cross' ? 'Cross-examination'
                  : msg.councilRound === 'initial' ? 'Initial view' : '';
                return (
                  <div key={idx} className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
                    {isUser ? (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--choice-bg)] text-[10px] font-medium text-[var(--text-muted)]">
                        You
                      </div>
                    ) : (
                      <AgentAvatar agentId={messageAgent?.id} size={28} className="mt-0.5" />
                    )}
                    <div className={`max-w-[86%] rounded-xl border px-3.5 py-3 text-[13px] leading-relaxed ${
                      isUser
                        ? 'border-[var(--input-border)] bg-[var(--choice-hover)] text-[var(--text-main)]'
                        : 'border-[var(--glass-border)] bg-[var(--bg-surface)] text-[var(--text-main)]'
                    }`}>
                      {messageAgent && (
                        <div className="mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
                          <span className="font-medium" data-agent={messageAgent.id} style={{ color: 'var(--agent-fg)' }}>{messageAgent.name}</span>
                          {phase && <span className="rounded-full border border-[var(--glass-border)] px-1.5 py-0.5 text-[11px] text-[var(--text-muted)]">{phase}</span>}
                          <span className="font-mono text-[var(--text-dim)]">{msg.provider} · {msg.modelId}</span>
                        </div>
                      )}
                      <div className="whitespace-pre-wrap">{msg.content.replace('[READY_TO_HATCH]', '')}</div>
                      {msg.isSummary && (
                        <div className="mt-3 flex flex-wrap gap-2 border-t border-[var(--glass-border)] pt-2.5">
                          <button
                            type="button"
                            onClick={recordDecision}
                            className="rounded-lg bg-[var(--btn-primary-bg)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--btn-primary-fg)] transition-opacity hover:opacity-85"
                          >
                            Record decision
                          </button>
                          {versions.length > 0 ? (
                            <button
                              type="button"
                              onClick={() => {
                                setCurrentVersionIdx(versions.length - 1);
                                setSelectedFile(null);
                                setActivePreviewTab('spec');
                                setSelectedWorkItem({ type: 'plan' });
                              }}
                              className="rounded-lg border border-[var(--input-border)] px-2.5 py-1.5 text-[12px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)]"
                            >
                              Open latest plan
                            </button>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={handleHatchPrompt}
                                disabled={!decisions.length}
                                title={!decisions.length ? 'Record a decision before generating a plan' : 'Generate implementation plan'}
                                className="rounded-lg border border-[var(--input-border)] px-2.5 py-1.5 text-[12px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)] disabled:cursor-not-allowed disabled:opacity-45"
                              >
                                Generate plan
                              </button>
                              {!decisions.length && <span className="self-center text-[11px] text-[var(--text-dim)]">Record a decision first</span>}
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              {isLoading && (
                <div className="flex items-center gap-2 text-[12px] text-[var(--text-muted)]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--text-muted)]" />
                  <span>Waiting for {activeAgent.name}…</span>
                </div>
              )}
              {isCouncilLoading && (
                <div className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)] p-3.5">
                  <div className="mb-2.5 flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-medium text-[var(--text-main)]">Council is discussing your question</span>
                    <span className="font-mono text-[11px] text-[var(--text-dim)]">2 rounds + decision</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {STUDIO_AGENTS.filter((agent) => {
                      const assignment = roleAssignments[agent.id];
                      return assignment?.provider === 'ollama' || Boolean(customKeys[assignment?.provider]);
                    }).map((agent) => (
                      <div key={agent.id} className="flex items-center gap-2 rounded-lg border border-[var(--glass-border)] px-2 py-1.5 text-[12px]">
                        <AgentAvatar agentId={agent.id} size={20} />
                        <span className="font-medium" data-agent={agent.id} style={{ color: 'var(--agent-fg)' }}>{agent.name}</span>
                        <span className="ml-auto text-[11px] text-[var(--text-dim)]">reviewing</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {connectedRoleCount ? (
        <div className="shrink-0 px-4 pb-4 pt-2 md:px-8">
          <div className="mx-auto w-full max-w-3xl">
            {renderComposer(isChatFresh)}
            {lastResponseTokens !== null && (
              <details className="mt-2 text-[12px] text-[var(--text-muted)]">
                <summary className="cursor-pointer">Response usage</summary>
                <p className="mt-1">{lastResponseTokens.toLocaleString()} tokens in the last measured response</p>
              </details>
            )}
          </div>
        </div>
      ) : !isChatFresh && (
        <div className="shrink-0 px-4 pb-4 pt-2 md:px-8">
          <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)] px-3.5 py-3 text-[12px]">
            <span className="text-[var(--text-muted)]">Connect a provider to continue this discussion.</span>
            <button
              type="button"
              onClick={() => { setSettingsView('connection'); setIsModalOpen(true); }}
              className="rounded-lg bg-[var(--btn-primary-bg)] px-3 py-1.5 font-medium text-[var(--btn-primary-fg)] hover:opacity-85"
            >
              Open AI setup
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderEmptyQueueMessage = () => {
    if (activeView === 'decisions') return 'No decisions recorded yet. Ask the council and record the outcome.';
    if (activeView === 'plans') return 'No implementation plan yet. Generate one from a team-room discussion.';
    if (activeView === 'tasks') return 'No tasks yet. Add the first concrete deliverable from a plan or manually.';
    return 'No work yet. Start a discussion with the team.';
  };

  const renderWorkView = () => {
    const titles = { work: 'Work', decisions: 'Decisions', plans: 'Plans', tasks: 'Tasks' };
    const descriptions = {
      work: 'Decisions, plans, and tasks for this project.',
      decisions: 'Recorded outcomes linked to this project room.',
      plans: 'Generated implementation plans and checkpoints.',
      tasks: 'Manual deliverables. Approval never runs an agent.',
    };
    const filterOptions = [
      { id: 'all', label: 'All' },
      { id: 'needs-you', label: `Needs you${needsYouCount ? ` (${needsYouCount})` : ''}` },
      { id: 'in-progress', label: 'In progress' },
      { id: 'done', label: 'Done' },
    ];
    return (
      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-5 md:px-8">
        <div className="mx-auto w-full max-w-5xl space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{titles[activeView] || 'Work'}</h1>
              <p className="mt-1 text-[13px] text-[var(--text-muted)]">{descriptions[activeView] || descriptions.work}</p>
            </div>
            {activeView === 'tasks' && (
              <button
                type="button"
                onClick={() => setIsNewTaskOpen((open) => !open)}
                className="rounded-lg border border-[var(--input-border)] px-3 py-1.5 text-[12px] font-medium text-[var(--text-main)] transition-colors hover:bg-[var(--choice-hover)]"
              >
                {isNewTaskOpen ? 'Cancel' : 'Add task'}
              </button>
            )}
          </div>

          {!isFreshWork && (
            <div className="flex w-fit flex-wrap items-center gap-1 rounded-lg border border-[var(--glass-border)] bg-[var(--bg-surface)] p-1" role="group" aria-label="Work filters">
              {filterOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={workFilter === option.id}
                  onClick={() => setWorkFilter(option.id)}
                  className={`rounded-md px-2.5 py-1 text-[12px] transition-colors ${workFilter === option.id ? 'bg-[var(--choice-hover)] font-medium text-[var(--text-main)]' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}

          {activeView === 'tasks' && isNewTaskOpen && (
            <form onSubmit={createTask} className="space-y-3 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)] p-4">
              <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_160px]">
                <label className="space-y-1">
                  <span className="block text-[12px] font-medium text-[var(--text-muted)]">Task title</span>
                  <input required aria-label="Task title" maxLength={200} className="liquid-input" value={newTaskTitle} onChange={(event) => setNewTaskTitle(event.target.value)} placeholder="What should be built?" />
                </label>
                <label className="space-y-1">
                  <span className="block text-[12px] font-medium text-[var(--text-muted)]">Owner</span>
                  <select aria-label="Task owner" className="liquid-input" value={newTaskOwner} onChange={(event) => setNewTaskOwner(event.target.value)}>
                    {['atlas', 'mira', 'kai', 'noor'].map((name) => <option key={name} value={name}>{name[0].toUpperCase() + name.slice(1)}</option>)}
                  </select>
                </label>
              </div>
              <label className="block space-y-1">
                <span className="block text-[12px] font-medium text-[var(--text-muted)]">Acceptance criteria</span>
                <textarea required aria-label="Task acceptance criteria" maxLength={2000} rows={2} className="liquid-input" value={newTaskCriteria} onChange={(event) => setNewTaskCriteria(event.target.value)} placeholder="What observable result means this task is complete?" />
              </label>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsNewTaskOpen(false)} className="rounded-lg px-3 py-1.5 text-[12px] text-[var(--text-muted)] hover:text-[var(--text-main)]">Cancel</button>
                <button type="submit" disabled={!newTaskTitle.trim() || !newTaskCriteria.trim()} className="rounded-lg bg-[var(--btn-primary-bg)] px-3 py-1.5 text-[12px] font-medium text-[var(--btn-primary-fg)] disabled:cursor-not-allowed disabled:opacity-45">Propose task</button>
              </div>
            </form>
          )}

          {isFreshWork ? (
            connectedRoleCount ? (
              <div className="mx-auto mt-6 w-full max-w-3xl rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)] p-5 md:p-6">
                <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">What should the team help decide?</h2>
                <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-[var(--text-muted)]">
                  Bring a product idea, a technical trade-off, or a problem. Start with one role or the full council.
                </p>
                <div className="mt-5">{renderComposer(true)}</div>
              </div>
            ) : (
              <div className="mt-2">{renderQuickConnect()}</div>
            )
          ) : viewWorkItems.length > 0 ? (
            <div className="overflow-hidden rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)]">
              <div className="hidden border-b border-[var(--glass-border)] px-4 py-2 text-[11px] font-medium uppercase tracking-wider text-[var(--text-dim)] md:grid md:grid-cols-[86px_76px_minmax(0,1fr)_124px_112px_88px] md:gap-3">
                <span>ID</span>
                <span>Type</span>
                <span>Title</span>
                <span>Status</span>
                <span>Owner</span>
                <span>Updated</span>
              </div>
              <div className="divide-y divide-[var(--glass-border)]">
                {viewWorkItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={item.select}
                    className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 px-4 py-3 text-left transition-colors hover:bg-[var(--choice-hover)] md:grid-cols-[86px_76px_minmax(0,1fr)_124px_112px_88px]"
                  >
                    <span className="hidden font-mono text-[11px] text-[var(--text-muted)] md:block">{item.id}</span>
                    <span className="hidden text-[12px] text-[var(--text-muted)] md:block">{item.typeLabel}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-medium text-[var(--text-main)]">{item.title}</span>
                      <span className="mt-0.5 block text-[11px] text-[var(--text-dim)] md:hidden">{item.id} · {item.owner} · {item.updated}</span>
                    </span>
                    <StatusPill label={item.status} tone={item.tone} />
                    <span className="hidden min-w-0 items-center gap-1.5 text-[12px] text-[var(--text-muted)] md:flex">
                      {agentIdFromOwner(item.owner) && <AgentAvatar agentId={agentIdFromOwner(item.owner)} size={18} />}
                      <span className="truncate">{item.owner}</span>
                    </span>
                    <span className="hidden text-[12px] text-[var(--text-muted)] md:block">{item.updated}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[var(--glass-border)] bg-[var(--bg-surface)] px-6 py-10 text-center">
              <p className="mx-auto max-w-md text-[13px] leading-relaxed text-[var(--text-muted)]">
                {workFilter !== 'all' ? 'Nothing matches this filter.' : renderEmptyQueueMessage()}
              </p>
              {workFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setWorkFilter('all')}
                  className="mt-3 rounded-lg border border-[var(--input-border)] px-3 py-1.5 text-[12px] text-[var(--text-main)] hover:bg-[var(--choice-hover)]"
                >
                  Show all
                </button>
              )}
              {workFilter === 'all' && (activeView === 'work' || activeView === 'plans' || activeView === 'decisions') ? (
                <button
                  type="button"
                  onClick={() => setActiveView('team')}
                  className="mt-3 rounded-lg border border-[var(--input-border)] px-3 py-1.5 text-[12px] text-[var(--text-main)] hover:bg-[var(--choice-hover)]"
                >
                  Open team room
                </button>
              ) : workFilter === 'all' && activeView === 'tasks' ? (
                <button
                  type="button"
                  onClick={() => setIsNewTaskOpen(true)}
                  className="mt-3 rounded-lg bg-[var(--btn-primary-bg)] px-3 py-1.5 text-[12px] font-medium text-[var(--btn-primary-fg)]"
                >
                  Add task
                </button>
              ) : null}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderBudgetsView = () => {
    const requestRatio = byokSafetyBudget > 0 ? Math.min(100, (byokRequestsToday / byokSafetyBudget) * 100) : 0;
    const tokenRatio = byokTokenBudget > 0 ? Math.min(100, (byokTokensToday / byokTokenBudget) * 100) : 0;
    const saveNumber = (key, value, setter) => {
      const parsed = parseInt(value, 10);
      if (!Number.isFinite(parsed)) return;
      setter(parsed);
      localStorage.setItem(key, String(parsed));
    };
    return (
      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-5 md:px-8">
        <div className="mx-auto w-full max-w-3xl space-y-5">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Budgets</h1>
            <p className="mt-1 text-[13px] text-[var(--text-muted)]">Daily BYOK usage reminders for requests you initiate.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <section className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-[13px] font-semibold">Requests today</h2>
                <span className="font-mono text-[12px] text-[var(--text-muted)]">{byokRequestsToday} / {byokSafetyBudget}</span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--choice-hover)]">
                <div className="h-full rounded-full bg-[var(--accent-text)]" style={{ width: `${requestRatio}%` }} />
              </div>
              <label className="mt-4 block space-y-1">
                <span className="block text-[12px] text-[var(--text-muted)]">Daily request reminder</span>
                <input
                  type="number"
                  min="5"
                  max="1000"
                  aria-label="Daily request reminder"
                  value={byokSafetyBudget}
                  onChange={(event) => saveNumber('vibe_hatch_byok_budget', event.target.value, setByokSafetyBudget)}
                  className="liquid-input w-32 font-mono"
                />
              </label>
              {byokRequestsToday >= byokSafetyBudget && (
                <p className="mt-2 text-[12px] text-[var(--tone-warning-fg)]">You have reached today’s request reminder.</p>
              )}
            </section>
            <section className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-[13px] font-semibold">Tokens today</h2>
                <span className="font-mono text-[12px] text-[var(--text-muted)]">{byokTokensToday.toLocaleString()} / {byokTokenBudget.toLocaleString()}</span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--choice-hover)]">
                <div className="h-full rounded-full bg-[var(--accent-text)]" style={{ width: `${tokenRatio}%` }} />
              </div>
              <label className="mt-4 block space-y-1">
                <span className="block text-[12px] text-[var(--text-muted)]">Daily token reminder</span>
                <input
                  type="number"
                  min="1000"
                  max="10000000"
                  step="1000"
                  aria-label="Daily token reminder"
                  value={byokTokenBudget}
                  onChange={(event) => saveNumber('vibe_hatch_byok_token_budget', event.target.value, setByokTokenBudget)}
                  className="liquid-input w-44 font-mono"
                />
              </label>
              {byokTokensToday >= byokTokenBudget && (
                <p className="mt-2 text-[12px] text-[var(--tone-warning-fg)]">You have reached today’s token reminder.</p>
              )}
            </section>
          </div>
          <p className="text-[12px] leading-relaxed text-[var(--text-muted)]">
            Counters reset by date in this browser. They estimate calls made from this browser and are not provider billing statements.
          </p>
          {!connectedRoleCount && (
            <button
              type="button"
              onClick={() => { setSettingsView('connection'); setIsModalOpen(true); }}
              className="rounded-lg border border-[var(--input-border)] px-3 py-1.5 text-[12px] text-[var(--text-main)] hover:bg-[var(--choice-hover)]"
            >
              Connect a provider
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderPlanBody = () => {
    if (!currentPromptContent) {
      return <p className="text-[13px] text-[var(--text-muted)]">No plan content in this checkpoint.</p>;
    }
    if (activePreviewTab === 'spec') {
      const displayText = cleanMarkdownForDisplay(currentPromptContent);
      if (planViewMode === 'raw') {
        return (
          <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-[var(--glass-border)] bg-[var(--code-bg)] p-4 font-mono text-[12px] leading-relaxed text-[var(--text-main)]">
            {displayText}
          </pre>
        );
      }
      return (
        <div className="rounded-lg border border-[var(--glass-border)] bg-[var(--code-bg)] p-4">
          <MarkdownView text={displayText} />
        </div>
      );
    }

    const validation = validateFileTags(currentPromptContent);
    const parsedFiles = parseCodebaseFiles(currentPromptContent);
    const fileList = Object.keys(parsedFiles);

    if (fileList.length === 0) {
      return (
        <div className="rounded-lg border border-[var(--glass-border)] bg-[var(--bg-surface)] p-6 text-center">
          <SvgIcon name={validation.isValid ? 'folder' : 'warning'} className={`mx-auto h-6 w-6 ${validation.isValid ? 'text-[var(--text-muted)]' : 'text-[var(--tone-error-fg)]'}`} />
          <h4 className="mt-3 text-[13px] font-medium">{validation.isValid ? 'No files in this checkpoint' : 'Malformed codebase tags'}</h4>
          <p className="mx-auto mt-1 max-w-sm text-[12px] leading-relaxed text-[var(--text-muted)]">
            {validation.isValid ? 'This plan does not contain a parsed file workspace. Switch back to Spec Sheet.' : 'The generated prompt contains malformed file tags, so the file tree cannot be rendered.'}
          </p>
          {!validation.isValid && (
            <ul className="mx-auto mt-3 max-h-40 max-w-sm space-y-1 overflow-auto rounded-lg bg-[var(--tone-error-bg)] p-3 text-left font-mono text-[11px] text-[var(--tone-error-fg)]">
              {validation.errors.map((err, idx) => <li key={idx}>• {err}</li>)}
            </ul>
          )}
        </div>
      );
    }

    if (selectedFile) {
      const activeCode = parsedFiles[selectedFile] || '';
      const handleEditCode = (newCode) => {
        const updatedVersions = [...versions];
        updatedVersions[currentVersionIdx] = updateFileContentInPrompt(currentPromptContent, selectedFile, newCode);
        setVersions(updatedVersions);
      };
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setSelectedFile(null)}
              className="rounded-lg border border-[var(--input-border)] px-2.5 py-1 text-[12px] text-[var(--text-main)] hover:bg-[var(--choice-hover)]"
            >
              ← Files
            </button>
            <span className="min-w-0 truncate font-mono text-[12px] text-[var(--text-muted)]">{selectedFile}</span>
            <button
              type="button"
              onClick={() => { navigator.clipboard.writeText(activeCode); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
              className="rounded-lg border border-[var(--input-border)] px-2.5 py-1 text-[12px] text-[var(--text-main)] hover:bg-[var(--choice-hover)]"
            >
              {copied ? 'Copied' : 'Copy file'}
            </button>
          </div>
          <div className="overflow-hidden rounded-lg border border-[var(--glass-border)] bg-[var(--code-bg)] p-1" style={{ minHeight: '360px' }}>
            <Editor
              height="360px"
              language={getLanguageFromFilename(selectedFile)}
              theme={theme === 'dark' ? 'vs-dark' : 'light'}
              value={activeCode}
              onChange={(val) => handleEditCode(val || '')}
              loading={<div className="p-4 font-mono text-[12px] text-[var(--text-muted)]">Loading editor…</div>}
              options={{
                fontSize: 12,
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
                minimap: { enabled: false },
                lineNumbers: 'on',
                scrollbar: { vertical: 'auto', horizontal: 'auto' },
                automaticLayout: true,
                readOnly: false,
                contextmenu: false,
              }}
            />
          </div>
        </div>
      );
    }

    const tree = buildFileTree(parsedFiles);
    return (
      <div className="space-y-2">
        {!validation.isValid && (
          <div className="rounded-lg border border-[var(--glass-border)] bg-[var(--tone-error-bg)] p-3 text-[12px] text-[var(--tone-error-fg)]">
            <p className="font-medium">Codebase parsing issues</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 font-mono text-[11px]">
              {validation.errors.map((err, idx) => <li key={idx}>{err}</li>)}
            </ul>
          </div>
        )}
        <p className="text-[11px] uppercase tracking-wider text-[var(--text-dim)]">Root directory</p>
        <div className="space-y-0.5">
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
      </div>
    );
  };

  const renderDetailPane = () => {
    if (!detailOpen) return null;
    let detailId = '';
    let detailTitle = '';
    let detailStatus = '';
    let detailTone = 'neutral';
    if (selectedDecision) {
      const decisionIndex = decisions.findIndex((decision) => decision.id === selectedDecision.id);
      detailId = `DEC-${String(decisions.length - decisionIndex).padStart(2, '0')}`;
      detailTitle = selectedDecision.title;
      detailStatus = 'Recorded';
      detailTone = 'success';
    } else if (selectedTask) {
      const taskIndex = workData.tasks.findIndex((task) => task.id === selectedTask.id);
      detailId = `TASK-${String(taskIndex + 1).padStart(2, '0')}`;
      detailTitle = selectedTask.title;
      const meta = TASK_STATUS_META[selectedTask.status] || { label: selectedTask.status, tone: 'neutral' };
      detailStatus = meta.label;
      detailTone = meta.tone;
    } else if (showPlanDetail) {
      detailId = `PLAN-${String(currentVersionIdx + 1).padStart(2, '0')}`;
      detailTitle = getPlanTitle(currentPromptContent, currentVersionIdx);
      detailStatus = versions.length > 1 && currentVersionIdx !== versions.length - 1 ? 'Checkpoint' : 'Current';
      detailTone = 'info';
    }
    const decisionOwnerAgent = selectedDecision ? agentIdFromOwner(selectedDecision.owner) : null;
    const taskOwnerAgent = selectedTask ? agentIdFromOwner(selectedTask.owner) : null;

    return (
      <>
        <div className="fixed inset-0 z-30 bg-black/45 xl:hidden" onClick={() => setSelectedWorkItem(null)} />
        <aside
          id="work-detail"
          aria-label="Work item detail"
          className="fixed inset-y-0 right-0 z-40 flex w-full flex-col border-l border-[var(--glass-border)] bg-[var(--bg-surface)] sm:w-[460px] xl:static xl:z-auto xl:h-[100dvh] xl:w-[460px] xl:shrink-0"
        >
          <div className="flex items-start justify-between gap-3 border-b border-[var(--glass-border)] px-4 py-3.5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">{detailId}</span>
                {detailStatus && <StatusPill label={detailStatus} tone={detailTone} />}
              </div>
              <h2 className="mt-1.5 truncate text-[15px] font-semibold" title={detailTitle}>{detailTitle}</h2>
            </div>
            <button
              type="button"
              onClick={() => setSelectedWorkItem(null)}
              aria-label="Close detail panel"
              className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)]"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {selectedDecision && (
              <div className="space-y-5 p-4">
                <div className="flex items-center gap-2 text-[12px] text-[var(--text-muted)]">
                  {decisionOwnerAgent && <AgentAvatar agentId={decisionOwnerAgent} size={20} />}
                  <span>Owner {selectedDecision.owner}{selectedDecision.createdAt ? ` · ${selectedDecision.createdAt}` : ''}</span>
                </div>
                <section className="space-y-2">
                  <h3 className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-dim)]">Decision</h3>
                  <p className="text-[15px] leading-relaxed text-[var(--text-main)]">{selectedDecision.title}</p>
                </section>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={copyOpenCodeHandoff} className="rounded-lg bg-[var(--btn-primary-bg)] px-3 py-1.5 text-[12px] font-medium text-[var(--btn-primary-fg)] hover:opacity-85">
                    {handoffCopied ? 'Copied' : 'Copy decision handoff'}
                  </button>
                  <button type="button" onClick={downloadOpenCodeHandoff} className="rounded-lg border border-[var(--input-border)] px-3 py-1.5 text-[12px] text-[var(--text-main)] hover:bg-[var(--choice-hover)]">
                    Download .md
                  </button>
                </div>
                <section className="space-y-2">
                  <h3 className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-dim)]">OpenCode handoff preview</h3>
                  <pre className="whitespace-pre-wrap rounded-lg border border-[var(--glass-border)] bg-[var(--code-bg)] p-3 text-[12px] leading-relaxed text-[var(--text-main)]">{handoffMarkdown}</pre>
                </section>
              </div>
            )}

            {selectedTask && (
              <div className="space-y-5 p-4">
                <dl className="grid grid-cols-2 gap-3 text-[12px]">
                  <div>
                    <dt className="text-[var(--text-dim)]">Owner</dt>
                    <dd className="mt-0.5 flex items-center gap-1.5 capitalize text-[var(--text-main)]">
                      {taskOwnerAgent && <AgentAvatar agentId={taskOwnerAgent} size={18} />}
                      <span>{selectedTask.owner}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--text-dim)]">Source</dt>
                    <dd className="mt-0.5 text-[var(--text-main)]">{selectedTask.sourcePlanVersion || 'Manual'}</dd>
                  </div>
                </dl>
                <section className="space-y-2">
                  <h3 className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-dim)]">Acceptance criteria</h3>
                  <p className="whitespace-pre-wrap text-[13px] leading-relaxed text-[var(--text-main)]">{selectedTask.criteria}</p>
                </section>
                <section className="space-y-2">
                  <h3 className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-dim)]">Actions</h3>
                  <div className="flex flex-wrap gap-2">
                    {(TASK_TRANSITIONS[selectedTask.status] || []).map((status) => {
                      const actionLabel = status === 'working' && selectedTask.status === 'review'
                        ? 'Return to work'
                        : (TASK_ACTION_LABELS[status] || status);
                      const isReject = status === 'rejected';
                      return (
                        <button
                          key={status}
                          type="button"
                          onClick={() => updateTaskStatus(selectedTask.id, status)}
                          className={`rounded-lg px-3 py-1.5 text-[12px] font-medium ${isReject ? 'border border-[var(--input-border)] text-[var(--tone-error-fg)] hover:bg-[var(--tone-error-bg)]' : 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:opacity-85'}`}
                        >
                          {actionLabel}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[12px] leading-relaxed text-[var(--text-muted)]">
                    Status changes track work manually. They do not run an agent or change the plan.
                  </p>
                </section>
                <section className="space-y-2">
                  <h3 className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-dim)]">History</h3>
                  <ol className="space-y-2">
                    {(selectedTask.history || []).slice().reverse().map((entry, idx) => (
                      <li key={`${entry.status}-${idx}`} className="flex items-center justify-between gap-2 text-[12px]">
                        <span className="text-[var(--text-main)]">{(TASK_STATUS_META[entry.status]?.label) || entry.status}</span>
                        <span className="text-[var(--text-dim)]">{formatWorkTime(entry.at)}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              </div>
            )}

            {showPlanDetail && (
              <div className="space-y-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[12px] text-[var(--text-muted)]">{versions.length} checkpoint{versions.length === 1 ? '' : 's'} · saved in this browser</div>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={copyToClipboard} className="rounded-lg border border-[var(--input-border)] px-2.5 py-1 text-[12px] text-[var(--text-main)] hover:bg-[var(--choice-hover)]">
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                    <button type="button" onClick={downloadMarkdown} className="rounded-lg border border-[var(--input-border)] px-2.5 py-1 text-[12px] text-[var(--text-main)] hover:bg-[var(--choice-hover)]">
                      Download .md
                    </button>
                  </div>
                </div>

                {versions.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[11px] text-[var(--text-dim)]">Checkpoints</span>
                    {versions.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => { setCurrentVersionIdx(idx); setSelectedFile(null); setActivePreviewTab('spec'); }}
                        aria-pressed={currentVersionIdx === idx}
                        title={idx === 0 ? 'Initial plan' : `Revision ${idx}`}
                        className={`rounded-md border px-2 py-1 font-mono text-[11px] ${currentVersionIdx === idx ? 'border-[var(--accent-text)] text-[var(--text-main)]' : 'border-[var(--input-border)] text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                      >
                        v{idx + 1}
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex w-fit items-center gap-1 rounded-lg border border-[var(--glass-border)] bg-[var(--bg-elevated)] p-1" role="group" aria-label="Plan view">
                    <button type="button" onClick={() => setActivePreviewTab('spec')} aria-pressed={activePreviewTab === 'spec'} className={`rounded-md px-2.5 py-1 text-[12px] ${activePreviewTab === 'spec' ? 'bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-fg)]' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}>
                      Spec Sheet
                    </button>
                    <button type="button" title="Files embedded in this plan Markdown (<file> blocks)" onClick={() => { setActivePreviewTab('workspace'); setSelectedFile(null); }} aria-pressed={activePreviewTab === 'workspace'} className={`rounded-md px-2.5 py-1 text-[12px] ${activePreviewTab === 'workspace' ? 'bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-fg)]' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}>
                      Files
                    </button>
                  </div>
                  {activePreviewTab === 'spec' && (
                    <button
                      type="button"
                      onClick={() => setPlanViewMode((mode) => mode === 'rendered' ? 'raw' : 'rendered')}
                      className="rounded-lg border border-[var(--input-border)] px-2.5 py-1 text-[12px] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    >
                      {planViewMode === 'rendered' ? 'Raw' : 'Rendered'}
                    </button>
                  )}
                </div>

                {renderPlanBody()}
                {activePreviewTab === 'workspace' && (
                  <p className="text-[11px] leading-relaxed text-[var(--text-dim)]">
                    Files are parsed from this plan’s Markdown. This view does not open or change local project files.
                  </p>
                )}

                <form onSubmit={handleRefinePrompt} className="space-y-2 border-t border-[var(--glass-border)] pt-4">
                  <label htmlFor="plan-refinement" className="block text-[12px] font-medium text-[var(--text-muted)]">Refine this plan</label>
                  <div className="flex gap-2">
                    <input
                      id="plan-refinement"
                      type="text"
                      className="liquid-input min-w-0 flex-1"
                      placeholder="Request a plan revision…"
                      value={refinementInput}
                      onChange={(event) => setRefinementInput(event.target.value)}
                      disabled={isCompiling}
                    />
                    <button
                      type="submit"
                      disabled={isCompiling || !refinementInput.trim()}
                      className="shrink-0 rounded-lg bg-[var(--btn-primary-bg)] px-3 py-1.5 text-[12px] font-medium text-[var(--btn-primary-fg)] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {isCompiling ? 'Refining…' : 'Refine'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </aside>
      </>
    );
  };

  const viewTitles = { work: 'Work', team: 'Room', budgets: 'Budgets' };
  const navItems = [
    { id: 'work', label: 'Work', icon: 'document', badge: needsYouCount },
    { id: 'team', label: 'Room', icon: 'chatbot' },
    { id: 'budgets', label: 'Budgets', icon: 'chart' },
  ];

  return (
    <div
      className={`relative flex h-[100dvh] overflow-hidden ${theme === 'light' ? 'light-mode' : ''}`}
      style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-main)' }}
    >
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          aria-hidden="true"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-40 flex h-[100dvh] w-[248px] shrink-0 flex-col border-r border-[var(--glass-border)] bg-[var(--bg-surface)] transition-transform duration-200 md:static md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="border-b border-[var(--glass-border)] p-3">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-[14px] font-semibold tracking-tight">Vibe Hatch <span className="font-normal text-[var(--text-muted)]">Code</span></span>
            <button
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              aria-label="Close navigation"
              className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)] md:hidden"
            >
              ✕
            </button>
          </div>
          <button
            type="button"
            onClick={renameActiveProject}
            title="Rename project"
            className="w-full rounded-lg border border-[var(--input-border)] bg-[var(--choice-bg)] p-2.5 text-left transition-colors hover:border-[var(--text-dim)]"
          >
            <span className="block text-[11px] uppercase tracking-wider text-[var(--text-dim)]">Project</span>
            <span className="mt-0.5 block truncate text-[13px] font-medium text-[var(--text-main)]">{activeFolder}</span>
          </button>
          <div className="mt-2 space-y-0.5">
            {folders.map((folder) => (
              <button
                key={folder}
                type="button"
                onClick={() => switchFolder(folder)}
                aria-current={activeFolder === folder ? 'true' : undefined}
                className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] transition-colors ${activeFolder === folder ? 'bg-[var(--choice-hover)] font-medium text-[var(--text-main)]' : 'text-[var(--text-muted)] hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)]'}`}
              >
                <SvgIcon name="folder" className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{folder}</span>
                {compilingProjects[folder] && (
                  <span className="ml-auto h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[var(--tone-info-fg)]" title="Generating plan" />
                )}
              </button>
            ))}
            <button
              type="button"
              onClick={handleAddFolder}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-[var(--text-muted)] transition-colors hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)]"
            >
              <SvgIcon name="plus" className="h-3.5 w-3.5 shrink-0" />
              <span>New project</span>
            </button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-2.5" aria-label="Workspace navigation">
          <div className="space-y-0.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={activeView === item.id ? 'page' : undefined}
                onClick={() => { setActiveView(item.id); setWorkFilter('all'); setIsSidebarOpen(false); }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${activeView === item.id ? 'bg-[var(--choice-hover)] font-medium text-[var(--text-main)]' : 'text-[var(--text-muted)] hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)]'}`}
              >
                <SvgIcon name={item.icon} className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span className="ml-auto rounded-full bg-[var(--tone-warning-bg)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--tone-warning-fg)]">{item.badge}</span>
                )}
              </button>
            ))}
          </div>
        </nav>

        <div className="space-y-2 border-t border-[var(--glass-border)] p-3">
          <button
            type="button"
            onClick={() => { setSettingsView('connection'); setIsModalOpen(true); setIsSidebarOpen(false); }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[12px] text-[var(--text-muted)] transition-colors hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)]"
          >
            <SvgIcon name="settings" className="h-4 w-4 shrink-0" />
            <span>AI setup</span>
          </button>
          {workspaceStorageError && (
            <p role="alert" className="px-1 text-[11px] leading-relaxed text-[var(--tone-error-fg)]">{workspaceStorageError}</p>
          )}
          <p className="px-1 pt-1 text-[11px] text-[var(--text-dim)]">Saved in this browser · © 2026 ChickenRice Studio</p>
        </div>
      </aside>

      <main className="flex h-[100dvh] min-w-0 flex-1 flex-col overflow-hidden bg-[var(--bg-main)]">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-[var(--glass-border)] px-4 md:px-6">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open navigation"
            className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)] md:hidden"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
          <div className="flex min-w-0 items-center gap-2 text-[13px]">
            <span className="truncate font-medium">{activeFolder}</span>
            <span className="text-[var(--text-dim)]">/</span>
            <span className="text-[var(--text-muted)]">{viewTitles[activeView]}</span>
            {compilingProjects[activeFolder] && (
              <span className="ml-1 hidden rounded-full bg-[var(--tone-info-bg)] px-2 py-0.5 text-[11px] text-[var(--tone-info-fg)] sm:inline">Generating plan…</span>
            )}
          </div>
          <div className="ml-auto flex items-center gap-2">
            {activeView !== 'team' && !isFreshWork && (
              <button
                type="button"
                onClick={() => { setActiveView('team'); setIsSidebarOpen(false); }}
                className="rounded-lg bg-[var(--btn-primary-bg)] px-3 py-1.5 text-[12px] font-medium text-[var(--btn-primary-fg)] hover:opacity-85"
              >
                New discussion
              </button>
            )}
          </div>
        </header>

        {errorMessage && (
          <div role="alert" className="mx-4 mt-3 flex items-start justify-between gap-3 rounded-lg border border-transparent px-3 py-2 text-[12px] md:mx-6" style={{ backgroundColor: 'var(--tone-error-bg)', color: 'var(--tone-error-fg)' }}>
            <span>{errorMessage}</span>
            <button type="button" onClick={() => setErrorMessage('')} aria-label="Dismiss error" className="shrink-0 font-medium">✕</button>
          </div>
        )}

        {activeView === 'team' && renderTeamRoom()}
        {activeView === 'budgets' && renderBudgetsView()}
        {activeView !== 'team' && activeView !== 'budgets' && renderWorkView()}
      </main>

      {renderDetailPane()}

      {/* Connections and Team roles — kept as distinct settings tabs */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-0 sm:p-4" role="dialog" aria-modal="true" aria-label="Connections and team roles">
          <div className="flex h-full max-h-[100dvh] w-full max-w-5xl flex-col overflow-hidden border border-[var(--glass-border)] bg-[var(--bg-surface)] sm:h-auto sm:max-h-[92dvh] sm:rounded-xl">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--glass-border)] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <SvgIcon name="settings" className="h-4 w-4 text-[var(--text-muted)]" />
                <h2 className="text-[15px] font-semibold">Settings</h2>
                <span className="rounded-full bg-[var(--choice-bg)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                  {customKeys[provider] ? `${PROVIDER_LABELS[provider] || provider} connected` : 'BYOK'}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex items-center gap-1.5 rounded-lg border border-[var(--glass-border)] px-2 py-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  title="Switch appearance"
                >
                  <SvgIcon name={theme === 'dark' ? 'sun' : 'moon'} className="h-3.5 w-3.5" />
                  <span>{theme === 'dark' ? 'Opal' : 'Void'}</span>
                </button>
                <button type="button" onClick={() => setIsModalOpen(false)} aria-label="Close settings" className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)]">✕</button>
              </div>
            </div>

            <div className="border-b border-[var(--glass-border)] px-4 py-2.5 sm:px-5">
              <p className="mb-2.5 text-[12px] leading-relaxed text-[var(--text-muted)]">
                Connect provider keys once, then assign any connected model to your AI team. Keys are used only for requests you initiate.
              </p>
              <div className="flex w-fit gap-1 rounded-lg border border-[var(--input-border)] bg-[var(--bg-elevated)] p-1" role="tablist" aria-label="Settings sections">
                <button type="button" role="tab" aria-selected={settingsView === 'connection'} onClick={() => setSettingsView('connection')} className={`rounded-md px-3 py-1.5 text-[12px] transition-colors ${settingsView === 'connection' ? 'bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-fg)]' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}>1. Connections</button>
                <button type="button" role="tab" aria-selected={settingsView === 'team'} onClick={() => {
                  setSettingsView('team');
                  Object.keys(customKeys).forEach((providerId) => {
                    if (!liveModels[providerId]?.length) fetchLiveModels(providerId);
                  });
                }} className={`rounded-md px-3 py-1.5 text-[12px] transition-colors ${settingsView === 'team' ? 'bg-[var(--btn-primary-bg)] font-medium text-[var(--btn-primary-fg)]' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}>2. Team roles</button>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
              {settingsView === 'connection' ? (
                <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
                  <aside className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)] p-2">
                    <div className="px-1.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--text-dim)]">Providers</div>
                    <div className="grid grid-cols-2 gap-1">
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
                        { id: 'ollama', name: 'Ollama (Local)' },
                      ].map((prov) => {
                        const isProviderConnected = prov.id === 'ollama' || Boolean(customKeys[prov.id]);
                        const isSelected = provider === prov.id;
                        return (
                          <button
                            key={prov.id}
                            type="button"
                            onClick={() => {
                              setProvider(prov.id);
                              setTempKeyInput(customKeys[prov.id] || '');
                              const models = effectiveModels(prov.id);
                              if (models.length > 0) setModelId(models[0].id);
                              if (customKeys[prov.id]) fetchLiveModels(prov.id);
                            }}
                            className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[12px] transition-colors ${isSelected ? 'bg-[var(--choice-hover)] font-medium text-[var(--text-main)]' : 'text-[var(--text-muted)] hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)]'}`}
                          >
                            <span className="truncate">{prov.name}</span>
                            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${isProviderConnected ? 'bg-[var(--accent-text)]' : 'bg-[var(--text-dim)] opacity-40'}`} title={isProviderConnected ? 'Connected' : 'Not configured'} />
                          </button>
                        );
                      })}
                    </div>
                  </aside>

                  <div className="space-y-4">
                    <form onSubmit={handleSaveKey} className="space-y-4 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)] p-4">
                      <div>
                        <label htmlFor="provider-key" className="mb-1.5 block text-[12px] font-medium text-[var(--text-main)]">API key</label>
                        <input
                          id="provider-key"
                          type={provider === 'ollama' ? 'text' : 'password'}
                          disabled={provider === 'ollama'}
                          placeholder={getKeyPlaceholder(provider)}
                          value={provider === 'ollama' ? '' : tempKeyInput}
                          onChange={(event) => setTempKeyInput(event.target.value)}
                          className="liquid-input font-mono text-[12px] disabled:opacity-60"
                        />
                        {provider !== 'ollama' && (
                          <a
                            href={getApiKeyLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Get your ${PROVIDER_LABELS[provider] || provider} API key (opens in a new tab)`}
                            className="mt-2 inline-block text-[12px] text-[var(--accent-text)] underline underline-offset-2"
                          >
                            Get your API key here ↗
                          </a>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--glass-border)] pt-4">
                        <button
                          type="button"
                          onClick={() => fetchLiveModels(provider)}
                          disabled={isFetchingModels}
                          className="rounded-lg border border-[var(--input-border)] px-3 py-1.5 text-[12px] text-[var(--text-main)] hover:bg-[var(--choice-hover)] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isFetchingModels ? 'Loading models…' : `Load live ${provider} models`}
                        </button>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => setIsModalOpen(false)} className="px-3 py-1.5 text-[12px] text-[var(--text-muted)] hover:text-[var(--text-main)]">Cancel</button>
                          <button type="submit" className="rounded-lg bg-[var(--btn-primary-bg)] px-3 py-1.5 text-[12px] font-medium text-[var(--btn-primary-fg)] hover:opacity-85">Save key</button>
                        </div>
                      </div>
                    </form>
                    <p className="px-1 text-[12px] leading-relaxed text-[var(--text-muted)]">
                      {modelsStatus || 'Model lists load live from your provider — built-in lists are only a fallback, and any model ID can be typed.'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[13px] font-semibold">Team assignments</h3>
                      <button
                        type="button"
                        onClick={testAllModels}
                        disabled={isTestingAll || !connectedRoleCount}
                        className="rounded-lg border border-[var(--input-border)] px-2.5 py-1 text-[12px] text-[var(--text-main)] transition-colors hover:bg-[var(--choice-hover)] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        {isTestingAll ? 'Testing models…' : 'Test all models'}
                      </button>
                    </div>
                    <span className="text-[12px] text-[var(--text-muted)]">
                      Choose a live model, or use a custom ID. Tests make one small BYOK request per unique model.
                    </span>
                  </div>
                  <div className="space-y-3">
                    {STUDIO_AGENTS.map((agent) => {
                      const assignment = roleAssignments[agent.id];
                      const assignedModels = effectiveModels(assignment.provider);
                      const isConnected = assignment.provider === 'ollama' || Boolean(customKeys[assignment.provider]);
                      const hasKnownModel = assignedModels.some((model) => model.id === assignment.modelId);
                      const healthKey = `${assignment.provider}:${assignment.modelId}`;
                      const health = modelHealth[healthKey];
                      const isTesting = Boolean(testingModels[healthKey]);
                      const statusLabel = isTesting
                        ? 'Testing…'
                        : health?.status === 'ok'
                          ? `Healthy · ${health.latencyMs} ms`
                          : health?.status === 'error'
                            ? 'Failed'
                            : isConnected ? 'Ready' : 'Needs key';
                      const statusTone = isTesting
                        ? 'info'
                        : health?.status === 'ok'
                          ? 'success'
                          : health?.status === 'error'
                            ? 'error'
                            : isConnected ? 'success' : 'warning';
                      return (
                        <div key={agent.id} className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)] p-3 md:grid-cols-[minmax(220px,1fr)_180px_minmax(280px,1.35fr)_auto] md:items-start">
                          <div className="flex min-w-0 items-start gap-3">
                            <AgentAvatar agentId={agent.id} size={36} />
                            <span className="min-w-0">
                              <span className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[var(--text-main)]">
                                <span data-agent={agent.id} style={{ color: 'var(--agent-fg)' }}>{agent.name}</span>
                                <StatusPill label={statusLabel} tone={statusTone} />
                              </span>
                              <span className="block truncate text-[12px] text-[var(--text-muted)]">{agent.role}</span>
                              <span className="block truncate text-[11px] text-[var(--text-dim)]">{agent.summary}</span>
                            </span>
                          </div>
                          <select
                            aria-label={`${agent.name} provider`}
                            value={assignment.provider}
                            onChange={(event) => {
                              const nextProvider = event.target.value;
                              const nextModel = effectiveModels(nextProvider)?.[0]?.id || '';
                              setRoleAssignments((current) => {
                                const updated = { ...current, [agent.id]: { provider: nextProvider, modelId: nextModel } };
                                localStorage.setItem('vibe_hatch_role_assignments', JSON.stringify(updated));
                                return updated;
                              });
                              if (customKeys[nextProvider]) fetchLiveModels(nextProvider);
                            }}
                            className="liquid-input text-[12px]"
                          >
                            {Object.keys(PROVIDER_MODELS).map((providerId) => <option key={providerId} value={providerId}>{PROVIDER_LABELS[providerId] || providerId}</option>)}
                          </select>
                          <div className="min-w-0">
                            <select
                              value={hasKnownModel ? assignment.modelId : '__custom__'}
                              onChange={(event) => {
                                if (event.target.value === '__custom__') return;
                                setRoleAssignments((current) => {
                                  const updated = { ...current, [agent.id]: { ...current[agent.id], modelId: event.target.value } };
                                  localStorage.setItem('vibe_hatch_role_assignments', JSON.stringify(updated));
                                  return updated;
                                });
                              }}
                              aria-label={`${agent.name} model`}
                              className="liquid-input text-[12px]"
                            >
                              {assignedModels.map((model) => <option key={model.id} value={model.id}>{model.name}</option>)}
                              <option value="__custom__">Custom model ID…</option>
                            </select>
                            {!hasKnownModel && (
                              <input
                                value={assignment.modelId}
                                onChange={(event) => setRoleAssignments((current) => {
                                  const updated = { ...current, [agent.id]: { ...current[agent.id], modelId: event.target.value } };
                                  localStorage.setItem('vibe_hatch_role_assignments', JSON.stringify(updated));
                                  return updated;
                                })}
                                placeholder="Enter model ID"
                                aria-label={`${agent.name} custom model ID`}
                                className="liquid-input mt-2 font-mono text-[12px]"
                              />
                            )}
                            {health?.status === 'error' && (
                              <p role="alert" className="mt-1.5 text-[11px] leading-relaxed text-[var(--tone-error-fg)]">{health.error}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2 md:justify-end">
                            <button
                              type="button"
                              onClick={() => testModelHealth({
                                provider: assignment.provider,
                                modelId: assignment.modelId,
                                apiKey: customKeys[assignment.provider] || null,
                              })}
                              disabled={isTesting || !isConnected || !assignment.modelId}
                              title={isConnected ? 'Make one small request to verify this model' : 'Connect this provider key first'}
                              className="rounded-lg border border-[var(--input-border)] px-2.5 py-1 text-[12px] text-[var(--text-main)] transition-colors hover:bg-[var(--choice-hover)] disabled:cursor-not-allowed disabled:opacity-45"
                            >
                              {isTesting ? 'Testing…' : 'Test'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Record decision dialog */}
      {decisionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form onSubmit={submitDecision} role="dialog" aria-modal="true" aria-labelledby="record-decision-title" className="w-full max-w-md space-y-4 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)] p-5 shadow-xl">
            <h2 id="record-decision-title" className="text-[16px] font-semibold">Record decision</h2>
            <p className="text-[12px] leading-relaxed text-[var(--text-muted)]">Give the decision a short, clear title. It will be linked to this project and included in handoffs.</p>
            <label className="block space-y-1.5">
              <span className="block text-[12px] font-medium text-[var(--text-muted)]">Decision title</span>
              <input autoFocus required maxLength={200} value={decisionTitle} onChange={(event) => setDecisionTitle(event.target.value)} placeholder="What did the team decide?" className="liquid-input text-[13px]" />
            </label>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setDecisionModalOpen(false)} className="px-3 py-1.5 text-[12px] text-[var(--text-muted)] hover:text-[var(--text-main)]">Cancel</button>
              <button type="submit" disabled={!decisionTitle.trim()} className="rounded-lg bg-[var(--btn-primary-bg)] px-3 py-1.5 text-[12px] font-medium text-[var(--btn-primary-fg)] disabled:cursor-not-allowed disabled:opacity-45">Record decision</button>
            </div>
          </form>
        </div>
      )}

      {/* Room settings drawer */}
      {isStackDrawerOpen && (
        <>
          <div onClick={() => setIsStackDrawerOpen(false)} className="fixed inset-0 z-40 bg-black/50" aria-hidden="true" />
          <aside className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col border-l border-[var(--glass-border)] bg-[var(--bg-surface)] shadow-xl animate-slide-in" aria-label="Room settings">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--glass-border)] px-4 py-3.5">
              <div className="flex items-center gap-2 text-[14px] font-semibold">
                <SvgIcon name="settings" className="h-4 w-4" />
                <span>Room settings</span>
              </div>
              <button type="button" onClick={() => setIsStackDrawerOpen(false)} aria-label="Close room settings" className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--choice-hover)] hover:text-[var(--text-main)]">✕</button>
            </div>
            <div className="flex-1 space-y-6 overflow-y-auto p-4 text-left">
              <ProjectWork
                value={workData.memory}
                error={workStorageError}
                onChange={(memory) => updateWorkData((current) => ({ ...current, memory }))}
              />

              <section className="space-y-3 border-t border-[var(--glass-border)] pt-4">
                <h3 className="text-[13px] font-semibold">Discussion parameters</h3>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <label htmlFor="discussion-temperature" className="font-medium text-[var(--text-main)]">Generation temperature</label>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">{temperature}</span>
                  </div>
                  <input id="discussion-temperature" type="range" min="0.1" max="1.0" step="0.1" value={temperature} onChange={(event) => setTemperature(parseFloat(event.target.value))} className="w-full accent-[var(--accent-text)]" />
                  <p className="text-[12px] leading-relaxed text-[var(--text-muted)]">Lower values keep answers structured and precise; higher values allow more exploratory suggestions.</p>
                </div>
                <label className="block space-y-1.5">
                  <span className="block text-[12px] font-medium text-[var(--text-main)]">Max output tokens</span>
                  <select value={maxTokens} onChange={(event) => setMaxTokens(parseInt(event.target.value, 10))} className="liquid-input text-[12px]">
                    <option value="2000">2,000 tokens (~1,500 words)</option>
                    <option value="4000">4,000 tokens (~3,000 words)</option>
                    <option value="8000">8,000 tokens (~6,000 words)</option>
                  </select>
                </label>
                <label className="block space-y-1.5">
                  <span className="block text-[12px] font-medium text-[var(--text-main)]">Custom prompt constraints</span>
                  <textarea value={systemNudge} onChange={(event) => setSystemNudge(event.target.value)} rows={3} className="liquid-input resize-none text-[12px]" placeholder="Optional instructions for every role in this room…" />
                </label>
              </section>

              <section className="space-y-3 border-t border-[var(--glass-border)] pt-4">
                <h3 className="text-[13px] font-semibold">Plan context</h3>
                <p className="text-[12px] leading-relaxed text-[var(--text-muted)]">Technologies and review focus included when generating plans.</p>
                <div className="grid grid-cols-2 gap-2">
                  {TECH_OPTIONS.map((tech) => {
                    const active = selectedStack.includes(tech.id);
                    return (
                      <button
                        key={tech.id}
                        type="button"
                        onClick={() => setSelectedStack((prev) => prev.includes(tech.id) ? prev.filter((id) => id !== tech.id) : [...prev, tech.id])}
                        className={`rounded-lg border p-2.5 text-left text-[12px] transition-colors ${active ? 'border-[var(--accent-text)] bg-[var(--tone-success-bg)] text-[var(--text-main)]' : 'border-[var(--input-border)] bg-[var(--choice-bg)] text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                      >
                        <span className="block font-medium">{tech.label}</span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-[var(--text-dim)]">{tech.desc}</span>
                      </button>
                    );
                  })}
                </div>
                <label className="flex items-center gap-3 text-[12px] text-[var(--text-main)]">
                  <input type="checkbox" checked={runRedTeam} onChange={(event) => setRunRedTeam(event.target.checked)} className="h-4 w-4 accent-[var(--accent-text)]" />
                  <span>Include security and performance review in plans</span>
                </label>
              </section>
            </div>
            <div className="flex gap-2 border-t border-[var(--glass-border)] p-3">
              <button
                type="button"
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
                className="flex-1 rounded-lg border border-[var(--input-border)] py-2 text-[12px] font-medium text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                Reset
              </button>
              <button type="button" onClick={() => setIsStackDrawerOpen(false)} className="flex-1 rounded-lg bg-[var(--btn-primary-bg)] py-2 text-[12px] font-medium text-[var(--btn-primary-fg)] hover:opacity-85">
                Done
              </button>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}
