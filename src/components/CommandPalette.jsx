import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose, onSelectAction }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose(!isOpen);
      }
      if (e.key === 'Escape' && isOpen) {
        onClose(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      label: 'Open Terminal',
      icon: '💻',
      category: 'Terminal',
      keywords: ['terminal', 'shell', 'zsh', 'cli', 'command', 'console'],
      action: () => onSelectAction('terminal')
    },
    {
      label: 'View Resume',
      icon: '📄',
      category: 'Resume',
      keywords: ['cv', 'resume', 'pdf', 'view'],
      action: () => window.open(portfolioData.personal.resumeUrl, '_blank', 'noopener,noreferrer')
    },
    {
      label: 'Get in Touch',
      icon: '✉️',
      category: 'Contact',
      keywords: ['contact', 'email', 'message', 'hire', 'touch', 'internship'],
      action: () => onSelectAction('contact')
    },
    {
      label: 'Recent Commits',
      icon: '🐙',
      category: 'GitHub',
      keywords: ['github', 'commits', 'activity', 'feed', 'repos', 'git'],
      action: () => onSelectAction('github')
    },
    {
      label: 'Writing',
      icon: '📖',
      category: 'Article',
      keywords: ['writing', 'blog', 'article', 'essay', 'coaldarpan'],
      action: () => onSelectAction('article')
    },
    {
      label: 'Open Tech Stack',
      icon: '🧠',
      category: 'Skills',
      keywords: ['tech', 'stack', 'skills', 'tools', 'languages', 'frameworks'],
      action: () => onSelectAction('stack')
    },
    {
      label: 'View Flagship Project: CoalDarpan',
      icon: '🏛️',
      category: 'Projects',
      keywords: ['coaldarpan', 'pwa', 'sih', 'hackathon', 'projects', 'builds'],
      action: () => onSelectAction('projects')
    },
    {
      label: 'View Project: Aptly.AI',
      icon: '⚡',
      category: 'Projects',
      keywords: ['aptly', 'ats', 'ai', 'gemini', 'projects', 'builds'],
      action: () => onSelectAction('projects')
    },
    {
      label: 'View Project: Cartify',
      icon: '🛍️',
      category: 'Projects',
      keywords: ['cartify', 'ecommerce', 'mern', 'shop', 'projects', 'builds'],
      action: () => onSelectAction('projects')
    },
    {
      label: 'View Experience & Education',
      icon: '💼',
      category: 'Experience',
      keywords: ['experience', 'education', 'ibm', 'abes', 'codechef', 'college'],
      action: () => onSelectAction('experience')
    },
    {
      label: 'Open LinkedIn Profile',
      icon: '💼',
      category: 'Social',
      keywords: ['linkedin', 'social', 'profile'],
      action: () => window.open(portfolioData.personal.linkedin, '_blank', 'noopener,noreferrer')
    },
  ];

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = actions.filter((a) => {
    if (!normalizedQuery) return true;
    return (
      a.label.toLowerCase().includes(normalizedQuery) ||
      a.category.toLowerCase().includes(normalizedQuery) ||
      a.keywords?.some((kw) => kw.toLowerCase().includes(normalizedQuery))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="absolute inset-0" onClick={() => onClose(false)}></div>

      <div className="relative w-full max-w-xl bg-[#090d14] border border-white/20 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(245,166,35,0.2)] overflow-hidden z-10 animate-scaleUp">
        
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 gap-3">
          <span className="text-white/40 text-lg">🔍</span>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            className="w-full bg-transparent text-white placeholder-white/40 text-sm outline-none font-sans"
          />
          <kbd className="px-2 py-0.5 rounded bg-white/10 text-white/50 text-[10px] font-mono-code font-bold">
            ESC
          </kbd>
        </div>

        {/* Action List */}
        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length > 0 ? (
            filtered.map((action, idx) => (
              <button
                key={idx}
                onClick={() => {
                  action.action();
                  onClose(false);
                }}
                className="w-full px-3 py-2.5 rounded-xl hover:bg-[#F5A623]/15 hover:border hover:border-[#F5A623]/30 transition-all flex items-center justify-between text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="text-base">{action.icon}</span>
                  <div>
                    <div className="text-xs font-semibold text-white group-hover:text-[#FFC15E] transition-colors">
                      {action.label}
                    </div>
                  </div>
                </div>

                <span className="text-[10px] font-mono-code text-white/40 group-hover:text-[#FFC15E]">
                  {action.category} ↗
                </span>
              </button>
            ))
          ) : (
            <div className="p-6 text-center text-white/40 text-xs font-mono-code">
              No matching commands found.
            </div>
          )}
        </div>

        <div className="px-4 py-2 bg-black/40 border-t border-white/[0.06] text-[10px] font-mono-code text-white/40 flex justify-between items-center">
          <span>Navigation Spotlight</span>
          <span>Press ↵ to select</span>
        </div>
      </div>
    </div>
  );
}
