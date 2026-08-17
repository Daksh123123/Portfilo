import React, { useState } from 'react';
import { Mail, Copy, Check, Send, ArrowUp, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/dakshData';
import { THEME_ACCENTS } from '../utils/themeUtils';
import { ThemeAccentKey } from '../types';

interface ContactSectionProps {
  currentTheme: ThemeAccentKey;
  onShowToast: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  currentTheme,
  onShowToast,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const activeTheme = THEME_ACCENTS[currentTheme];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    onShowToast(`Copied ${PERSONAL_INFO.email} to clipboard!`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      onShowToast('Please provide your name and a brief message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Daksh,\n\n${message}\n\nFrom: ${name} (${email || 'No email provided'})`);
    window.open(`mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`, '_blank');
    onShowToast('Opened your mail client to send message to Daksh!');
    setName('');
    setEmail('');
    setMessage('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span>09 — LET'S CONNECT</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            say hello,
            <br />
            <span className="text-yellow-400">don't be shy.</span>
          </h2>
          <p className="text-sm font-mono text-zinc-400">
            // Open for collaborations, tech discussions, AI workflows & robotics
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 space-y-6 shadow-xl backdrop-blur-sm">
            <div className="space-y-2">
              <div className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                DIRECT INBOX
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Get in touch with Daksh
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-mono leading-relaxed">
                Whether you have an interesting project, question about AI agents, or want to collaborate on hardware & web apps.
              </p>
            </div>

            {/* Email Card with 1-click copy */}
            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
              <div className="text-[11px] font-mono text-zinc-500 flex items-center justify-between">
                <span>PRIMARY EMAIL</span>
                <span className="text-emerald-400 font-semibold">ACTIVE</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-mono text-xs sm:text-sm text-cyan-400 hover:underline truncate font-semibold"
                >
                  {PERSONAL_INFO.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition-colors flex-shrink-0"
                  title="Copy Email"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Quick specifications checklist */}
            <div className="p-4 rounded-xl bg-zinc-950/70 border border-zinc-800/70 font-mono text-xs text-zinc-400 space-y-2">
              <div className="text-zinc-500">// SPECS SUMMARY</div>
              <div className="flex items-center justify-between">
                <span>Developer:</span>
                <span className="text-zinc-200">Daksh Mathur</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Born:</span>
                <span className="text-amber-400">{PERSONAL_INFO.born}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Status:</span>
                <span className="text-emerald-400">{PERSONAL_INFO.status}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 backdrop-blur-sm shadow-xl">
            <form onSubmit={handleSendMessage} className="space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <span className="text-zinc-400 uppercase font-bold tracking-wider">// DISPATCH DIRECT MESSAGE</span>
                <span className="text-zinc-500">RFC 5322 Mailto</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-zinc-400 text-[11px] uppercase">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Rivera"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-zinc-700 text-zinc-100 placeholder-zinc-600 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-400 text-[11px] uppercase">Your Email (Optional)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. alex@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-zinc-700 text-zinc-100 placeholder-zinc-600 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-400 text-[11px] uppercase">Message Content *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about a project, ideas, or questions for Daksh..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-zinc-700 text-zinc-100 placeholder-zinc-600 outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] text-zinc-500">// direct mail dispatch</span>
                <button
                  type="submit"
                  className={`px-6 py-2.5 rounded-xl bg-gradient-to-r ${activeTheme.primary} text-zinc-950 font-bold tracking-wider hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 uppercase`}
                >
                  <span>SEND TO DAKSH</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 font-bold">Daksh Mathur</span>
            <span>• Born 27 Jan 2012</span>
            <span>• Builder & Developer</span>
          </div>

          <div className="flex items-center gap-4">
            <span>AI Systems • Web Apps • Robotics</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
              title="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
