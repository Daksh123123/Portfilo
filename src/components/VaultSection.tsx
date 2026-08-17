import React, { useState } from 'react';
import {
  Sparkles,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Lock,
  Unlock,
  BookOpen,
  FolderLock,
} from 'lucide-react';
import {
  VAULT_PROMPTS,
  HIDDEN_INTERNET_LINKS,
  USEFUL_UTILITIES,
  AI_LEARNING_RESOURCES,
} from '../data/dakshData';
import { THEME_ACCENTS } from '../utils/themeUtils';
import { ThemeAccentKey } from '../types';

interface VaultSectionProps {
  currentTheme: ThemeAccentKey;
  onShowToast: (msg: string) => void;
}

export const VaultSection: React.FC<VaultSectionProps> = ({
  currentTheme,
  onShowToast,
}) => {
  const [openPromptId, setOpenPromptId] = useState<string | null>('omnisolve');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeTheme = THEME_ACCENTS[currentTheme];

  const handleCopyPrompt = (id: string, content: string, title: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    onShowToast(`Copied "${title}" prompt to clipboard!`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="vault" className="py-20 sm:py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>08 — A GIFT FROM DAKSH</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            the <span className="text-yellow-400">vault.</span>
          </h2>
          <p className="text-sm font-mono text-zinc-400">
            // words that work — curated prompt stash & high-yield developer resources
          </p>
        </div>

        {/* 7 Expandable Prompt Accordions */}
        <div className="space-y-4 mb-16">
          <div className="font-mono text-xs text-zinc-500 uppercase tracking-wider flex items-center gap-2">
            <FolderLock className="w-4 h-4 text-yellow-400" />
            <span>BATTLE-TESTED PROMPT BLUEPRINTS ({VAULT_PROMPTS.length})</span>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {VAULT_PROMPTS.map((prompt) => {
              const isOpen = openPromptId === prompt.id;
              const isCopied = copiedId === prompt.id;

              return (
                <div
                  key={prompt.id}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen
                      ? 'bg-zinc-900/70 border-zinc-700 shadow-xl'
                      : 'bg-zinc-900/30 border-zinc-800/80 hover:border-zinc-750 hover:bg-zinc-900/50'
                  }`}
                >
                  {/* Accordion Trigger Header */}
                  <div
                    onClick={() => setOpenPromptId(isOpen ? null : prompt.id)}
                    className="p-4 sm:p-5 flex items-center justify-between cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className="font-mono text-xs font-bold text-yellow-400">
                        {prompt.number}
                      </span>
                      <div>
                        <h3 className="font-mono text-sm sm:text-base font-bold text-white tracking-tight">
                          {prompt.title}
                        </h3>
                        <p className="font-mono text-[11px] text-zinc-500">{prompt.tags}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyPrompt(prompt.id, prompt.content, prompt.title);
                        }}
                        className={`p-2 rounded-lg border font-mono text-xs flex items-center gap-1.5 transition-all ${
                          isCopied
                            ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                            : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-700'
                        }`}
                        title="Copy prompt text"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="hidden sm:inline text-[11px]">COPIED</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-zinc-400" />
                            <span className="hidden sm:inline text-[11px]">COPY</span>
                          </>
                        )}
                      </button>

                      <div className="p-2 text-zinc-500 hover:text-zinc-300">
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Prompt Content */}
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 border-t border-zinc-800/80 font-mono text-xs text-zinc-300">
                      <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-900 space-y-2">
                        <div className="text-zinc-500 text-[10px] uppercase tracking-wider flex items-center justify-between border-b border-zinc-900 pb-2">
                          <span>SYSTEM PROMPT INSTRUCTION</span>
                          <span>SYNTAX: RAW TEXT</span>
                        </div>
                        <pre className="whitespace-pre-wrap font-mono text-xs text-zinc-200 leading-relaxed overflow-x-auto pt-1">
                          {prompt.content}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 Bottom Resource Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: The Hidden Internet */}
          <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 space-y-4 shadow-lg flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 font-bold">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>The Hidden Internet</span>
              </div>
              <p className="text-xs text-zinc-400 font-mono">
                Curated platforms for zero-cost hosting, deep research, and AI directories.
              </p>
              <div className="space-y-2 pt-2">
                {HIDDEN_INTERNET_LINKS.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800/60 hover:border-zinc-700 flex items-center justify-between text-xs font-mono text-zinc-300 group"
                  >
                    <div>
                      <div className="font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {link.title}
                      </div>
                      <div className="text-[10px] text-zinc-500">{link.description}</div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Useful Utilities */}
          <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 space-y-4 shadow-lg flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 font-bold">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>Useful Utilities</span>
              </div>
              <p className="text-xs text-zinc-400 font-mono">
                Workflow automation engines and developer stashes.
              </p>
              <div className="space-y-2 pt-2">
                {USEFUL_UTILITIES.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-zinc-950/70 border border-zinc-800/60 hover:border-zinc-700 flex items-center justify-between text-xs font-mono text-zinc-300 group"
                  >
                    <div>
                      <div className="font-bold text-white group-hover:text-emerald-400 transition-colors">
                        {link.title}
                      </div>
                      <div className="text-[10px] text-zinc-500">{link.description}</div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3: AI Learning Resources */}
          <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 space-y-4 shadow-lg flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-purple-400 font-bold">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>{AI_LEARNING_RESOURCES.title}</span>
              </div>
              <p className="text-xs text-zinc-300 font-mono leading-relaxed">
                {AI_LEARNING_RESOURCES.description}
              </p>
              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-900 text-[11px] font-mono text-zinc-400 space-y-1.5">
                <div>• Prompt Architecture & Agent Loops</div>
                <div>• ESP32 Hardware & WebSockets</div>
                <div>• React 18 & Full Stack Delivery</div>
              </div>
            </div>

            <button
              onClick={() => onShowToast('All vault resources are unlocked and available!')}
              className="w-full py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-mono text-zinc-200 transition-colors"
            >
              Unlocked & Open
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
