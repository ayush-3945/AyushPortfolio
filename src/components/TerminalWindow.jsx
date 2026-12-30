import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'skills',
  'projects',
  'education',
  'resume',
  'github',
  'contact',
  'sudo hire-me',
  'matrix',
  'theme',
  'clear',
  'history',
  'date',
  'exit'
];

export default function TerminalWindow({ onOpenWindow, onClose }) {
  const { personal, projects } = portfolioData;
  const [input, setInput] = useState('');
  
  // 3. Command History Persistence across window close/open within the session
  const [history, setHistory] = useState(() => {
    try {
      const saved = sessionStorage.getItem('terminal_cmd_history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [historyIndex, setHistoryIndex] = useState(-1);
  const [outputList, setOutputList] = useState([]);
  
  // 1. Matrix mode defaults to OFF
  const [matrixMode, setMatrixMode] = useState(false);
  
  const terminalScrollRef = useRef(null);
  const inputLineRef = useRef(null);
  const inputRef = useRef(null);
  const matrixCanvasRef = useRef(null);

  // 2. Intro Animation: Full ASCII banner only on FIRST open per session
  useEffect(() => {
    try {
      const hasOpened = sessionStorage.getItem('terminal_has_opened');
      if (!hasOpened) {
        sessionStorage.setItem('terminal_has_opened', 'true');
        setOutputList([
          {
            type: 'banner',
            content: `
 █████╗ ██╗   ██╗██╗   ██╗███████╗██╗  ██╗
██╔══██╗╚██╗ ██╔╝██║   ██║██╔════╝██║  ██║
███████║ ╚████╔╝ ██║   ██║███████╗███████║
██╔══██║  ╚██╔╝  ██║   ██║╚════██║██╔══██║
██║  ██║   ██║   ╚██████╔╝███████║██║  ██║
╚═╝  ╚═╝   ╚═╝    ╚═════╝ ╚══════╝╚═╝  ╚═╝
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚡ AYUSH KUMAR PANDEY // FULL STACK DEVELOPER
Type 'help' to view available commands.
Try 'sudo hire-me' for a developer easter egg!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`
          }
        ]);
      } else {
        setOutputList([
          {
            type: 'compact_welcome',
            content: `⚡ AYUSH PANDEY // TERMINAL v1.0.0 (zsh) — Type 'help' for commands, 'sudo hire-me' for easter egg.`
          }
        ]);
      }
    } catch (e) {
      setOutputList([
        {
          type: 'compact_welcome',
          content: `⚡ AYUSH PANDEY // TERMINAL v1.0.0 (zsh) — Type 'help' to begin.`
        }
      ]);
    }
  }, []);

  // Auto scroll to bottom so the active input line is always visible after command output
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      if (terminalScrollRef.current) {
        terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
      }
      inputLineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
    return () => cancelAnimationFrame(raf);
  }, [outputList]);

  // Keep input focused when clicking anywhere in the terminal
  const handleFocus = (e) => {
    if (e?.target?.closest('a, button')) return;
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus();
  };

  // Matrix Rain Canvas Effect with 15% opacity
  useEffect(() => {
    if (!matrixMode || !matrixCanvasRef.current) return;
    const canvas = matrixCanvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    const chars = '01AYUSH_PANDEY_AI_FULLSTACK_REACT_NODE_GEMINI_0123456789$#@&%';
    const fontSize = 12;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    const interval = setInterval(() => {
      ctx.fillStyle = 'rgba(6, 9, 14, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#F5A623';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 45);

    return () => clearInterval(interval);
  }, [matrixMode]);

  const handleKeyDown = (e) => {
    // Autocomplete with TAB
    if (e.key === 'Tab') {
      e.preventDefault();
      const current = input.trim().toLowerCase();
      if (!current) return;
      const match = AVAILABLE_COMMANDS.find((cmd) => cmd.startsWith(current));
      if (match) {
        setInput(match);
      }
      return;
    }

    // Command History UP / DOWN
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx < history.length) {
        setHistoryIndex(nextIdx);
        setInput(history[history.length - 1 - nextIdx]);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[history.length - 1 - nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
      return;
    }

    // Clear buffer shortcut Ctrl + L
    if (e.ctrlKey && e.key === 'l') {
      e.preventDefault();
      setOutputList([]);
      return;
    }

    // Submit Command on Enter
    if (e.key === 'Enter') {
      e.preventDefault();
      const rawCmd = input.trim();
      if (!rawCmd) return;

      // Add to command history & persist to sessionStorage
      setHistory((prev) => {
        const updated = [...prev, rawCmd];
        try {
          sessionStorage.setItem('terminal_cmd_history', JSON.stringify(updated));
        } catch (e) {
          // ignore
        }
        return updated;
      });

      setHistoryIndex(-1);
      setInput('');

      // Execute command
      executeCommand(rawCmd);
    }
  };

  const handleOpenResume = async (loadingId) => {
    const resumePath = '/Ayush_Pandey_Resume.pdf';
    try {
      let res = await fetch(resumePath, { method: 'HEAD' });
      if (res.status === 405) {
        res = await fetch(resumePath);
      }
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || contentType.toLowerCase().includes('text/html')) {
        throw new Error('Resume not found');
      }
      window.open(resumePath, '_blank', 'noopener,noreferrer');
      setOutputList((prev) => [
        ...prev.filter((item) => !(item.type === 'loading' && item.id === loadingId)),
        {
          type: 'success',
          text: `📄 Resume opened in new tab (${resumePath})`,
          href: resumePath
        }
      ]);
    } catch (err) {
      setOutputList((prev) => [
        ...prev.filter((item) => !(item.type === 'loading' && item.id === loadingId)),
        { type: 'error', text: 'Resume not found' }
      ]);
    }
  };

  const executeCommand = (cmdStr) => {
    const parts = cmdStr.trim().split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const flag = parts[1]?.toLowerCase();

    // Echo typed command
    const newOutput = [{ type: 'command', text: cmdStr }];

    switch (cmd) {
      case 'help':
        newOutput.push({
          type: 'help',
          data: [
            { cmd: 'whoami', desc: 'Display engineer identity, bio & university' },
            { cmd: 'skills [--all, --ai]', desc: 'Categorized engineering tech stack matrix' },
            { cmd: 'projects [--top]', desc: 'Selected projects (CoalDarpan, Aptly.AI, Cartify)' },
            { cmd: 'education', desc: 'Academic background, internships & leadership' },
            { cmd: 'resume', desc: 'View my resume (PDF)' },
            { cmd: 'github [--stats]', desc: 'Commit metrics & real GitHub data summary' },
            { cmd: 'contact [--resume]', desc: 'Email address, socials, or view resume' },
            { cmd: 'sudo hire-me', desc: '🎉 Priority recruiter handshake easter egg' },
            { cmd: 'matrix', desc: 'Toggle cyber matrix code rain background' },
            { cmd: 'theme', desc: 'Display active aesthetic color tokens' },
            { cmd: 'history', desc: 'List previously executed shell commands' },
            { cmd: 'clear', desc: 'Clear the terminal output screen (or Ctrl+L)' },
            { cmd: 'exit', desc: 'Close the terminal window' }
          ]
        });
        break;

      case 'whoami':
        newOutput.push({
          type: 'whoami',
          name: personal.name,
          role: personal.role,
          university: 'ABES Engineering College, Ghaziabad (3rd Year CSE)',
          bio: personal.tagline,
          location: personal.location,
          status: '⚡ Open to SDE internships'
        });
        break;

      case 'skills':
        newOutput.push({
          type: 'skills',
          flag,
          skills: {
            frontend: ['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
            backend: ['Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'REST APIs'],
            tools: ['Gemini AI', 'Python', 'C/C++', 'Java', 'Git', 'Vercel', 'Firebase']
          }
        });
        break;

      case 'projects':
        newOutput.push({
          type: 'projects',
          flag,
          projects: flag === '--top' ? projects.slice(0, 2) : projects
        });
        break;

      case 'education':
        newOutput.push({
          type: 'education',
          items: [
            {
              institution: 'ABES Engineering College',
              detail: 'B.Tech CSE',
              period: '2024-2028'
            },
            {
              institution: 'IBM PBEL',
              detail: 'Web & Mobile Development [Virtual internship / Training program]',
              period: '2025'
            },
            {
              institution: 'CodeChef ABESEC Chapter',
              detail: 'PR & Outreach, Technical Community',
              period: '2025-2026'
            }
          ]
        });
        break;

      case 'resume': {
        const loadingId = Date.now();
        newOutput.push({ type: 'loading', id: loadingId, text: 'Checking resume file' });
        setOutputList((prev) => [...prev, ...newOutput]);
        handleOpenResume(loadingId);
        return;
      }

      case 'github': {
        // Show loading indicator first
        const loadingId = Date.now();
        newOutput.push({ type: 'loading', id: loadingId, text: 'Fetching GitHub metrics' });
        setOutputList((prev) => [...prev, ...newOutput]);

        (async () => {
          const username = personal.github.split('/').filter(Boolean).pop();
          try {
            const [userRes, reposRes] = await Promise.all([
              fetch(`https://api.github.com/users/${username}`),
              fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`)
            ]);

            if (!userRes.ok || !reposRes.ok) {
              throw new Error('GitHub API request failed');
            }

            const userData = await userRes.json();
            const reposData = await reposRes.json();
            const totalStars = Array.isArray(reposData)
              ? reposData.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0)
              : 0;
            const topRepos = Array.isArray(reposData)
              ? reposData.slice(0, 3).map((repo) => ({
                  name: repo.full_name,
                  url: repo.html_url,
                  language: repo.language,
                  stars: repo.stargazers_count
                }))
              : [];

            setOutputList((prev) => [
              ...prev.filter((item) => !(item.type === 'loading' && item.id === loadingId)),
              {
                type: 'github',
                flag,
                username: userData.login,
                profile: userData.html_url,
                publicRepos: userData.public_repos,
                followers: userData.followers,
                following: userData.following,
                totalStars,
                topRepos
              }
            ]);
          } catch (err) {
            setOutputList((prev) => [
              ...prev.filter((item) => !(item.type === 'loading' && item.id === loadingId)),
              { type: 'error', text: 'GitHub data unavailable' }
            ]);
          }
        })();
        return;
      }

      case 'contact':
        if (flag === '--resume' || flag === '[--resume]') {
          const loadingId = Date.now();
          newOutput.push({ type: 'loading', id: loadingId, text: 'Checking resume file' });
          setOutputList((prev) => [...prev, ...newOutput]);
          handleOpenResume(loadingId);
          return;
        } else {
          newOutput.push({
            type: 'contact',
            email: personal.email,
            github: personal.github,
            linkedin: personal.linkedin,
            x: 'https://x.com/PandeyAyush2304'
          });
        }
        break;

      case 'sudo':
        if (parts[1]?.toLowerCase() === 'hire-me') {
          // 🎉 Trigger Confetti Easter Egg!
          try {
            confetti({
              particleCount: 120,
              spread: 80,
              origin: { y: 0.6 },
              colors: ['#F5A623', '#FFC15E', '#10b981', '#ffffff']
            });
          } catch (err) {
            // ignore
          }

          newOutput.push({
            type: 'easter-egg',
            text: '[ACCESS GRANTED] Initiating recruiter priority handshake protocol...'
          });

          // Navigate to contact after 1.2s
          setTimeout(() => {
            if (onOpenWindow) onOpenWindow('contact');
          }, 1200);
        } else {
          newOutput.push({
            type: 'error',
            text: `sudo: ${parts[1] || 'command'}: permission denied. Try 'sudo hire-me'`
          });
        }
        break;

      case 'matrix':
        setMatrixMode((prev) => !prev);
        newOutput.push({
          type: 'info',
          text: `Matrix cyber code rain ${!matrixMode ? 'ENABLED' : 'DISABLED'}.`
        });
        break;

      case 'theme':
        newOutput.push({
          type: 'theme',
          name: 'Amber Gold & Sunset Glow',
          primary: '#F5A623',
          hover: '#FFC15E',
          background: '#06090e',
          matrixAccent: '#34d399 (Contributions Matrix)'
        });
        break;

      case 'history':
        newOutput.push({
          type: 'history',
          items: history
        });
        break;

      case 'date':
        newOutput.push({
          type: 'info',
          text: new Date().toString()
        });
        break;

      case 'clear':
        setOutputList([]);
        return;

      case 'exit':
        if (onClose) onClose();
        return;

      default:
        newOutput.push({
          type: 'error',
          text: `command not found: ${cmd}. Type 'help' for valid commands.`
        });
        break;
    }

    setOutputList((prev) => [...prev, ...newOutput]);
  };

  return (
    <div
      ref={terminalScrollRef}
      onClick={handleFocus}
      role="region"
      aria-label="Interactive Developer Terminal"
      className="relative w-full h-full flex-1 min-h-0 bg-[#06090e] text-[#f8fafc] font-mono-code text-xs sm:text-sm p-4 pb-32 overflow-y-auto select-text scrollbar-subtle cursor-text"
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
    >
      {/* 1. Matrix Canvas Layer - Subdued 15% opacity so text remains fully legible */}
      {matrixMode && (
        <canvas
          ref={matrixCanvasRef}
          className="absolute inset-0 pointer-events-none opacity-15 z-0"
        />
      )}

      {/* 4. Output Renderers with accessible live log */}
      <div 
        role="log" 
        aria-live="polite" 
        aria-relevant="additions" 
        aria-atomic="false" 
        className="relative z-10 space-y-3"
      >
        {outputList.map((item, idx) => (
          <div key={idx} className="leading-relaxed">
            {item.type === 'banner' && (
              <pre className="text-[#F5A623] text-[10px] sm:text-xs leading-tight font-bold whitespace-pre-wrap">
                {item.content}
              </pre>
            )}

            {item.type === 'compact_welcome' && (
              <div className="p-2.5 rounded-xl bg-[#06090e]/85 backdrop-blur-[2px] border border-white/[0.08] text-[#FFC15E] text-xs font-bold">
                {item.content}
              </div>
            )}

            {item.type === 'command' && (
              <div className="flex items-center gap-2 text-white/80 font-bold">
                <span className="text-[#FFC15E]">ayush@portfolio:~$</span>
                <span className="text-white">{item.text}</span>
              </div>
            )}

            {item.type === 'help' && (
              <div className="my-2 p-3.5 rounded-xl bg-[#06090e]/85 backdrop-blur-[2px] border border-white/[0.08] space-y-1.5 shadow-md">
                <div className="text-[#FFC15E] font-bold pb-1 border-b border-white/[0.06]">
                  AVAILABLE COMMANDS:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                  {item.data.map((c, cIdx) => (
                    <div key={cIdx} className="flex items-start gap-2">
                      <span className="text-[#F5A623] font-bold min-w-[120px]">{c.cmd}</span>
                      <span className="text-white/60 text-[11px]">{c.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {item.type === 'whoami' && (
              <div className="p-3.5 rounded-xl bg-[#06090e]/85 backdrop-blur-[2px] border border-white/[0.08] space-y-2 shadow-md">
                <div className="text-lg font-bold text-white flex items-center gap-2">
                  <span>👨‍💻 {item.name}</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-[#F5A623]/20 text-[#FFC15E] border border-[#F5A623]/30">
                    {item.role}
                  </span>
                </div>
                <p className="text-white/80 text-xs">{item.bio}</p>
                <div className="text-[11px] text-white/50 pt-1 border-t border-white/[0.05]">
                  🎓 {item.university} | 📍 {item.location}
                </div>
                <div className="text-[#FFC15E] text-xs font-bold">{item.status}</div>
              </div>
            )}

            {item.type === 'skills' && (
              <div className="p-3.5 rounded-xl bg-[#06090e]/85 backdrop-blur-[2px] border border-white/[0.08] space-y-2.5 shadow-md">
                <div className="text-[#FFC15E] font-bold">Tech Stack:</div>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[#F5A623] font-bold">Frontend: </span>
                    <span className="text-white/80">{item.skills.frontend.join(', ')}</span>
                  </div>
                  <div>
                    <span className="text-[#F5A623] font-bold">Backend & DB: </span>
                    <span className="text-white/80">{item.skills.backend.join(', ')}</span>
                  </div>
                  <div>
                    <span className="text-[#F5A623] font-bold">AI / ML & Tools: </span>
                    <span className="text-white/80">{item.skills.tools.join(', ')}</span>
                  </div>
                </div>
              </div>
            )}

            {item.type === 'loading' && (
              <div className="flex items-center gap-2 text-[#FFC15E] text-xs font-bold animate-pulse">
                <span className="inline-block w-3 h-3 border-2 border-[#F5A623] border-t-transparent rounded-full animate-spin"></span>
                <span>{item.text}<span className="inline-block w-6 text-left animate-[ellipsis_1.2s_steps(3,end)_infinite]">...</span></span>
              </div>
            )}

            {item.type === 'projects' && (
              <div className="p-3.5 rounded-xl bg-[#06090e]/85 backdrop-blur-[2px] border border-white/[0.08] space-y-3 shadow-md">
                <div className="text-[#FFC15E] font-bold">
                  Selected Projects ({item.projects.length}):
                </div>
                {item.projects.map((p, pIdx) => {
                  const stack = p.tags || p.techStack || [];
                  const liveLink = p.live || p.liveUrl;
                  return (
                    <div key={pIdx} className="pb-2 border-b border-white/[0.05] last:border-0 last:pb-0">
                      <div className="flex flex-wrap items-center gap-2 font-bold text-white">
                        <span>• {p.title}</span>
                        {stack.length > 0 && (
                          <span className="text-[10px] text-[#F5A623]">({stack.join(', ')})</span>
                        )}
                      </div>
                      <p className="text-white/70 text-[11px] mt-0.5">{p.description}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-1">
                        {liveLink && (
                          <a href={liveLink} target="_blank" rel="noreferrer" className="text-[#FFC15E] text-[11px] underline inline-block">
                            Live: {liveLink} ↗
                          </a>
                        )}
                        {p.githubUrl && (
                          <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-white/60 hover:text-[#FFC15E] text-[11px] underline inline-block">
                            GitHub ↗
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {item.type === 'education' && (
              <div className="p-3.5 rounded-xl bg-[#06090e]/85 backdrop-blur-[2px] border border-white/[0.08] space-y-2 shadow-md">
                <div className="text-[#FFC15E] font-bold">Education & Credentials:</div>
                {item.items.map((edu, eIdx) => (
                  <div key={eIdx} className="text-xs text-white/80 flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-white/[0.05] last:border-0 last:pb-0">
                    <div>
                      <span className="text-white font-semibold">{edu.institution}</span>
                      <span className="text-white/50"> — {edu.detail}</span>
                    </div>
                    <span className="text-[#F5A623] text-[11px]">{edu.period}</span>
                  </div>
                ))}
              </div>
            )}

            {item.type === 'github' && (
              <div className="p-3.5 rounded-xl bg-[#06090e]/85 backdrop-blur-[2px] border border-white/[0.08] space-y-2 shadow-md">
                <div className="text-[#FFC15E] font-bold">GitHub API Metrics (@{item.username}):</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-white/80">
                  <div>📦 Public Repos: <span className="text-[#FFC15E] font-bold">{item.publicRepos}</span></div>
                  <div>⭐ Total Stars: <span className="text-[#FFC15E] font-bold">{item.totalStars}</span></div>
                  <div>👥 Followers: <span className="text-[#FFC15E] font-bold">{item.followers}</span></div>
                  <div>🔁 Following: <span className="text-[#FFC15E] font-bold">{item.following}</span></div>
                </div>
                {item.topRepos?.length > 0 && (
                  <div className="pt-1 border-t border-white/[0.05] space-y-1">
                    <div className="text-[11px] text-white/50">Recently Updated Repositories:</div>
                    {item.topRepos.map((repo, rIdx) => (
                      <div key={rIdx} className="text-xs text-white/80 flex flex-wrap items-center gap-2">
                        <a href={repo.url} target="_blank" rel="noreferrer" className="text-[#F5A623] underline">
                          {repo.name} ↗
                        </a>
                        {repo.language && <span className="text-[10px] text-white/50">[{repo.language}]</span>}
                        <span className="text-[10px] text-white/50">★ {repo.stars}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="text-xs text-[#F5A623] underline">
                  <a href={item.profile} target="_blank" rel="noreferrer">{item.profile} ↗</a>
                </div>
              </div>
            )}

            {item.type === 'contact' && (
              <div className="p-3.5 rounded-xl bg-[#06090e]/85 backdrop-blur-[2px] border border-white/[0.08] space-y-1.5 shadow-md">
                <div className="text-[#FFC15E] font-bold">Contact Channels:</div>
                <div className="text-xs text-white/80">📧 Email: <a href={`mailto:${item.email}`} className="text-[#F5A623] underline">{item.email}</a></div>
                <div className="text-xs text-white/80">💼 LinkedIn: <a href={item.linkedin} target="_blank" rel="noreferrer" className="text-[#F5A623] underline">{item.linkedin}</a></div>
                <div className="text-xs text-white/80">🐙 GitHub: <a href={item.github} target="_blank" rel="noreferrer" className="text-[#F5A623] underline">{item.github}</a></div>
                <div className="text-xs text-white/80">𝕏 X: <a href={item.x} target="_blank" rel="noreferrer" className="text-[#F5A623] underline">{item.x}</a></div>
              </div>
            )}

            {item.type === 'easter-egg' && (
              <div className="p-4 rounded-xl bg-[#F5A623]/15 border border-[#F5A623]/40 text-[#FFC15E] font-bold animate-pulse space-y-1">
                <div>🎉 {item.text}</div>
                <div className="text-xs text-white/80 font-normal">Opening Contact window in 1s...</div>
              </div>
            )}

            {item.type === 'theme' && (
              <div className="p-3.5 rounded-xl bg-[#06090e]/85 backdrop-blur-[2px] border border-white/[0.08] space-y-1 text-xs shadow-md">
                <div className="text-[#FFC15E] font-bold">Active Palette: {item.name}</div>
                <div>Primary Accent: <span className="text-[#F5A623] font-bold">{item.primary}</span></div>
                <div>Hover Glow: <span className="text-[#FFC15E] font-bold">{item.hover}</span></div>
                <div>Matrix Accent: <span className="text-emerald-400 font-bold">{item.matrixAccent}</span></div>
              </div>
            )}

            {item.type === 'history' && (
              <div className="p-3 rounded-xl bg-[#06090e]/85 backdrop-blur-[2px] border border-white/[0.06] text-xs space-y-1 shadow-md">
                <div className="text-white/40 font-bold">Command History:</div>
                {item.items.map((h, hIdx) => (
                  <div key={hIdx} className="text-white/70">{hIdx + 1}. {h}</div>
                ))}
              </div>
            )}

            {item.type === 'error' && (
              <div className="text-red-400 text-xs">❌ {item.text}</div>
            )}

            {item.type === 'success' && (
              <div className="text-emerald-400 text-xs">
                ✅ {item.text}{' '}
                {item.href && (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline text-[#FFC15E]">
                    View Resume ↗
                  </a>
                )}
              </div>
            )}

            {item.type === 'info' && (
              <div className="text-[#FFC15E] text-xs">ℹ️ {item.text}</div>
            )}
          </div>
        ))}

        {/* 4. Live Accessible Input Line */}
        <div ref={inputLineRef} className="flex items-center gap-2 pt-2 scroll-mb-32">
          <label htmlFor="terminal-command-input" className="sr-only">
            Terminal command line input. Type help to view available commands.
          </label>
          <span className="text-[#FFC15E] font-bold select-none" aria-hidden="true">ayush@portfolio:~$</span>
          <input
            id="terminal-command-input"
            ref={inputRef}
            type="text"
            role="textbox"
            aria-label="Terminal command line input"
            aria-describedby="terminal-help-hint"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            className="flex-1 bg-transparent text-white outline-none border-none font-mono-code text-xs sm:text-sm caret-[#F5A623]"
            placeholder="type command (e.g. help, skills, sudo hire-me)..."
          />
          <span id="terminal-help-hint" className="sr-only">
            Type help to view available commands, or sudo hire-me for priority recruiter handshake.
          </span>
        </div>
      </div>
    </div>
  );
}
