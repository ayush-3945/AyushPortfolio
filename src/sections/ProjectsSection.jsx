import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ExternalLink, Github, Sparkles, Layers, ShieldCheck, Zap } from 'lucide-react';

export default function ProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="w-full max-w-[1580px] mx-auto px-4 sm:px-8 md:px-12 py-16 scroll-mt-20">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#F5A623] uppercase tracking-widest mb-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse shadow-[0_0_8px_#FFC15E]"></span>
            <span>Selected Projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Projects <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5A623] via-[#FFC15E] to-amber-200">& Architecture</span>
          </h2>
        </div>
        <span className="text-xs font-mono-code text-white/40 tracking-widest uppercase">
          VOL. 01 // 2026
        </span>
      </div>

      <div className="space-y-8">
        {/* Project 1: CoalDarpan */}
        <div className="glass-bento rounded-3xl p-6 sm:p-9 relative overflow-hidden border border-[#F5A623]/30 hover:border-[#F5A623]/60 shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(245,166,35,0.15)] group transition-all duration-300">
          <div className="relative z-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-2xl">🏛️</span>
                <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-[#FFC15E] transition-colors tracking-tight">
                  CoalDarpan
                </h3>
                <span className="px-3 py-1 rounded-full bg-[#F5A623]/12 text-[#FFC15E] border border-[#F5A623]/25 text-[10px] font-mono-code font-bold uppercase tracking-wider">
                  COAL MINING COMPLIANCE PWA
                </span>
              </div>
              <span className="text-xs font-mono-code text-white/40 font-semibold">2026 • GOVERNANCE PWA</span>
            </div>

            <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-4xl">
              Offline-first PWA that digitizes statutory compliance and hazard reporting for Indian coal mines. Gemini triages field reports, alerts reach the command center in real time over WebSockets, and access is role-based (JWT). Team project: I built the AI triage, real-time alerts, offline sync and auth.
            </p>

            {/* Architecture Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center group-hover:border-[#F5A623]/25 transition-all">
                <div className="text-[#FFC15E] font-black text-xl">Gemini Triage</div>
                <div className="text-[10px] text-white/40 font-mono-code uppercase mt-0.5">HAZARD CLASSIFICATION</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center group-hover:border-[#F5A623]/25 transition-all">
                <div className="text-[#F5A623] font-black text-xl">WebSocket</div>
                <div className="text-[10px] text-white/40 font-mono-code uppercase mt-0.5">REAL-TIME ALERTS</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center group-hover:border-[#F5A623]/25 transition-all">
                <div className="text-amber-400 font-black text-xl">JWT RBAC</div>
                <div className="text-[10px] text-white/40 font-mono-code uppercase mt-0.5">ROLE DASHBOARDS</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center group-hover:border-[#F5A623]/25 transition-all">
                <div className="text-amber-300 font-black text-xl">PWA</div>
                <div className="text-[10px] text-white/40 font-mono-code uppercase mt-0.5">OFFLINE SYNC</div>
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS', 'Google Gemini', 'JWT', 'PWA'].map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/70 text-xs font-mono-code hover:border-[#F5A623]/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/[0.06]">
              <a
                href="https://coaldarpan.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#F5A623] hover:bg-[#FFC15E] text-black font-bold text-xs transition-all shadow-md flex items-center gap-2"
              >
                <span>Live Demo</span>
                <ExternalLink size={14} />
              </a>

              <a
                href="https://github.com/ayush-3945/ai-smart-issue-routing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 hover:border-[#F5A623]/40 text-white hover:text-[#FFC15E] font-semibold text-xs transition-all flex items-center gap-2 group/btn"
              >
                <span>GitHub Repository</span>
                <span className="group-hover/btn:translate-x-0.5 transition-transform">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Project 2: Aptly.AI */}
        <div className="glass-bento rounded-3xl p-6 sm:p-9 relative overflow-hidden border border-[#F5A623]/40 hover:border-[#F5A623]/70 shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(245,166,35,0.2)] group transition-all duration-300">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-500/20 via-orange-600/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-2xl">⚡</span>
                <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-[#FFC15E] transition-colors tracking-tight">
                  Aptly.AI
                </h3>
                <span className="px-3 py-1 rounded-full bg-[#F5A623]/12 text-[#FFC15E] border border-[#F5A623]/25 text-[10px] font-mono-code font-bold uppercase tracking-wider">
                  AI-ASSISTED ATS
                </span>
              </div>
              <span className="text-xs font-mono-code text-white/40 font-semibold">2026 • AI PLATFORM</span>
            </div>

            <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-4xl">
              Applicant tracking system where Gemini 2.5 Flash scores resumes against jobs on skills, experience, domain and education. Falls back to a keyword matcher and labels the result. Includes a recruiter Kanban pipeline and JD quality checks with inclusivity warnings.
            </p>

            {/* Architecture Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center group-hover:border-[#F5A623]/25 transition-all">
                <div className="text-[#FFC15E] font-black text-xl">Gemini 2.5</div>
                <div className="text-[10px] text-white/40 font-mono-code uppercase mt-0.5">RESUME SCORING</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center group-hover:border-[#F5A623]/25 transition-all">
                <div className="text-[#F5A623] font-black text-xl">Kanban</div>
                <div className="text-[10px] text-white/40 font-mono-code uppercase mt-0.5">ATS PIPELINE</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center group-hover:border-[#F5A623]/25 transition-all">
                <div className="text-amber-400 font-black text-xl">JD Scorer</div>
                <div className="text-[10px] text-white/40 font-mono-code uppercase mt-0.5">QUALITY &amp; INCLUSIVITY</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center group-hover:border-[#F5A623]/25 transition-all">
                <div className="text-amber-300 font-black text-xl">Fallback</div>
                <div className="text-[10px] text-white/40 font-mono-code uppercase mt-0.5">KEYWORD MATCHER</div>
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['React 19', 'Node.js', 'Express', 'MongoDB', 'Gemini 2.5 Flash API', 'JWT', 'Vanilla CSS'].map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/70 text-xs font-mono-code hover:border-[#F5A623]/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/[0.06]">
              <a
                href="https://aptly-zeta.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#F5A623] hover:bg-[#FFC15E] text-black font-bold text-xs transition-all shadow-md flex items-center gap-2"
              >
                <span>Live Demo</span>
                <ExternalLink size={14} />
              </a>

              <a
                href="https://github.com/ayush-3945/Aptly"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 hover:border-[#F5A623]/40 text-white hover:text-[#FFC15E] font-semibold text-xs transition-all flex items-center gap-2 group/btn"
              >
                <span>GitHub Repository</span>
                <span className="group-hover/btn:translate-x-0.5 transition-transform">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Project 3: Cartify */}
        <div className="glass-bento rounded-3xl p-6 sm:p-9 relative overflow-hidden border border-white/[0.08] hover:border-[#F5A623]/40 shadow-[0_20px_50px_rgba(0,0,0,0.7)] group transition-all duration-300">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-2xl">🛍️</span>
                <h3 className="text-2xl font-bold text-white group-hover:text-[#FFC15E] transition-colors tracking-tight">
                  Cartify
                </h3>
                <span className="px-3 py-1 rounded-full bg-[#F5A623]/12 text-[#FFC15E] border border-[#F5A623]/25 text-[10px] font-mono-code font-bold uppercase tracking-wider">
                  E-COMMERCE · MERN
                </span>
              </div>
              <span className="text-xs font-mono-code text-white/40 font-semibold">2026</span>
            </div>

            <p className="text-white/70 text-sm sm:text-[15px] leading-relaxed max-w-3xl">
              Full-stack e-commerce app with JWT auth (HTTP-only cookies, OTP verification), product search and filters, Redux cart and wishlist, coupon codes, PDF invoices and an admin dashboard with sales analytics. 520+ seeded demo products.
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'JWT', 'MUI'].map((t, i) => (
                <span key={i} className="text-xs font-mono-code px-3 py-1.5 rounded-xl bg-white/[0.04] text-white/70 border border-white/[0.08]">
                  {t}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/[0.06]">
              <a
                href="https://cartify-mern-ruddy.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#F5A623] hover:bg-[#FFC15E] text-black font-bold text-xs transition-all shadow-md flex items-center gap-2"
              >
                <span>Live Demo</span>
                <ExternalLink size={14} />
              </a>

              <a
                href="https://github.com/ayush-3945/cartify-mern"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 hover:border-[#F5A623]/40 text-white hover:text-[#FFC15E] font-semibold text-xs transition-all flex items-center gap-2 group/btn"
              >
                <span>GitHub Repository</span>
                <span className="group-hover/btn:translate-x-0.5 transition-transform">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
