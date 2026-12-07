import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function TopMenuBar({ onOpenWindow, onScrollTo, activeSection = 'hero' }) {
  const [timeStr, setTimeStr] = useState('');
  const routerNavigate = useNavigate();
  const location = useLocation();
  const isActivityPage = location.pathname === '/activity';
  const isContactActive = !isActivityPage && activeSection === 'contact';

  const handleNavigate = (id) => {
    if (id === 'home') {
      if (location.pathname !== '/') routerNavigate('/');
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (id === 'activity') {
      routerNavigate('/activity');
      return;
    }

    if (onOpenWindow && ['terminal', 'github'].includes(id)) {
      onOpenWindow(id);
    } else {
      if (location.pathname !== '/') {
        routerNavigate('/');
        // Simple timeout to wait for home page to render before scrolling
        setTimeout(() => {
          if (onScrollTo) onScrollTo(id);
        }, 100);
      } else {
        if (onScrollTo) onScrollTo(id);
      }
    }
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      };
      setTimeStr(now.toLocaleDateString('en-US', options).toUpperCase());
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="w-full border-b border-white/[0.08] bg-[#06090e]/90 backdrop-blur-xl px-6 md:px-12 py-3.5 flex items-center justify-between text-xs tracking-wider z-50 sticky top-0">
      {/* Left */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => handleNavigate('home')}
          className="font-bold tracking-widest text-white uppercase text-xs hover:text-[#FFC15E] transition-colors cursor-pointer flex items-center gap-2"
        >
          <span className="text-[#F5A623]">⚡</span>
          <span>AYUSH</span>
        </button>
        <button
          onClick={() => handleNavigate('activity')}
          className={`${isActivityPage ? 'text-white font-bold' : 'text-white/60'} hover:text-[#FFC15E] transition-colors font-mono-code text-[11px] tracking-wider uppercase cursor-pointer`}
        >
          Activity
        </button>
        <button
          onClick={() => handleNavigate('contact')}
          className={`${isContactActive ? 'text-white font-bold' : 'text-white/60'} hover:text-[#FFC15E] transition-colors font-mono-code text-[11px] tracking-wider uppercase cursor-pointer hidden sm:block`}
        >
          Contact
        </button>
      </div>

      {/* Center Live Date */}
      <div className="hidden md:flex items-center gap-2 text-white/60 font-mono-code text-[11px] tracking-[0.2em] font-medium select-none">
        <span>{timeStr || 'WEDNESDAY, AUGUST 26, 2026'}</span>
      </div>

      {/* Right Custom Protocol */}
      <div className="flex items-center gap-4">
        <span className="text-[#FFC15E] text-[10px] font-mono-code tracking-[0.15em] uppercase px-3 py-1 rounded-full bg-[#F5A623]/12 border border-[#F5A623]/30 font-bold shadow-[0_0_12px_rgba(245,166,35,0.2)]">
          SIUUU PROTOCOL // 2026 ⚡
        </span>
      </div>
    </header>
  );
}
