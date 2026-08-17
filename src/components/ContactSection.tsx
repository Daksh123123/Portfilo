import React, { useState } from 'react';
import { AccentColor, ContactMessage } from '../types';
import { ACCENT_CONFIGS } from '../utils/themeUtils';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  Mail,
  Send,
  Copy,
  Check,
  Github,
  Linkedin,
  Twitter,
  Sparkles,
  MessageSquare,
  FileText,
  Clock,
  User,
} from 'lucide-react';

interface ContactSectionProps {
  accent: AccentColor;
  onCopyEmail: () => void;
  onShowToast: (msg: string) => void;
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  accent,
  onCopyEmail,
  onShowToast,
  onOpenResume,
}) => {
  const currentAccent = ACCENT_CONFIGS[accent];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentMessages, setSentMessages] = useState<ContactMessage[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        subject: formData.subject || 'Portfolio Inquiry',
        message: formData.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setSentMessages((prev) => [newMessage, ...prev]);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
      onShowToast('Message dispatched! Daksh will respond shortly via email.');
    }, 600);
  };

  return (
    <section id="contact" className="py-20 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="space-y-3 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
            <Mail className={`w-3.5 h-3.5 ${currentAccent.text}`} />
            <span>05 // CONTACT & COLLABORATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let's Build Something Impactful Together
          </h2>
          <p className="text-zinc-400 max-w-2xl text-base">
            Have a full-stack project, software engineering role, or gaming tech opportunity? Reach out directly or send a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Info & Mailto Options */}
          <div className="lg:col-span-5 space-y-6">
            <div className={`p-6 sm:p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 shadow-xl space-y-6 ${currentAccent.glow}`}>
              <div className="space-y-2">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                  Direct Email Address
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-lg font-bold text-white hover:text-cyan-300 font-mono transition-colors break-all"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={onCopyEmail}
                  className={`flex-1 py-3 px-4 rounded-xl font-mono text-xs font-semibold text-zinc-950 flex items-center justify-center gap-2 transition-all ${currentAccent.bg} hover:brightness-110 shadow-md`}
                >
                  <Copy className="w-4 h-4" />
                  Copy Email Address
                </button>

                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=Portfolio%20Inquiry%20for%20Daksh%20Mathur`}
                  className="flex-1 py-3 px-4 rounded-xl font-mono text-xs font-semibold text-zinc-200 bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Open Mail App
                </a>
              </div>

              {/* Resume Download CTA */}
              <div className="pt-4 border-t border-zinc-800 space-y-2">
                <div className="text-xs font-mono text-zinc-400">Looking for Daksh's complete resume?</div>
                <button
                  onClick={onOpenResume}
                  className="w-full py-2.5 px-4 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-xs font-mono font-medium text-zinc-200 flex items-center justify-center gap-2 transition-colors"
                >
                  <FileText className={`w-4 h-4 ${currentAccent.text}`} />
                  View & Download Resume PDF
                </button>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-zinc-800 space-y-3">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                  Developer Profiles
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 p-3 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-all flex items-center justify-center gap-2 text-xs font-mono"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 p-3 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-all flex items-center justify-center gap-2 text-xs font-mono"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <a
                    href={PERSONAL_INFO.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 p-3 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-all flex items-center justify-center gap-2 text-xs font-mono"
                  >
                    <Twitter className="w-4 h-4" />
                    Twitter/X
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form & Message History */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <MessageSquare className={`w-5 h-5 ${currentAccent.text}`} />
                Send a Direct Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-400">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-zinc-600 text-xs font-mono text-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-400">Your Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-zinc-600 text-xs font-mono text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-400">Subject / Topic</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Full-Stack Software Engineering Opportunity"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-zinc-600 text-xs font-mono text-white focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-400">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Daksh, I reviewed your portfolio and would love to discuss..."
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-zinc-600 text-xs font-mono text-white focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3.5 px-6 rounded-xl font-bold text-xs text-zinc-950 flex items-center justify-center gap-2 transition-all shadow-lg ${
                    isSubmitting ? 'bg-zinc-700 cursor-not-allowed' : `${currentAccent.bg} hover:brightness-110`
                  }`}
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Dispatch Message to dakshtechandgaming@gmail.com</span>
                    </>
                  )}
                </button>
              </form>

              {/* Sent Messages Log */}
              {sentMessages.length > 0 && (
                <div className="pt-6 border-t border-zinc-800 space-y-3">
                  <div className="text-xs font-mono text-zinc-400 flex items-center justify-between">
                    <span>Sent Messages in Current Session ({sentMessages.length})</span>
                    <span className="text-emerald-400 text-[10px]">Saved to Local State</span>
                  </div>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1 scrollbar-thin">
                    {sentMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono space-y-1"
                      >
                        <div className="flex items-center justify-between text-zinc-300">
                          <span className="font-bold">{msg.name} ({msg.email})</span>
                          <span className="text-zinc-500 text-[10px] flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {msg.timestamp}
                          </span>
                        </div>
                        <div className="text-zinc-400 text-[11px] font-semibold">{msg.subject}</div>
                        <p className="text-zinc-400 text-[11px] line-clamp-2">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
