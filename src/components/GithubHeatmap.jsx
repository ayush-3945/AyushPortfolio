import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';

const INTENSITY_CLASSES = [
  'bg-white/[0.04]',
  'bg-emerald-950/70 border border-emerald-800/40',
  'bg-emerald-700/80',
  'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]',
  'bg-[#34d399] shadow-[0_0_10px_rgba(52,211,153,0.8)]'
];

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function getLevelFromEntry(entry) {
  if (!entry || !entry.count) return 0;
  if (typeof entry.level === 'number' && entry.level >= 1 && entry.level <= 4) {
    return entry.level;
  }
  if (entry.count <= 2) return 1;
  if (entry.count <= 5) return 2;
  if (entry.count <= 9) return 3;
  return 4;
}

function buildCalendarWeeks(contributions) {
  const weeks = [];
  let currentWeek = new Array(7).fill(null);

  contributions.forEach((entry, idx) => {
    const dateObj = new Date(`${entry.date}T00:00:00`);
    const dayOfWeek = Number.isNaN(dateObj.getTime()) ? idx % 7 : dateObj.getDay();
    if (dayOfWeek === 0 && currentWeek.some(Boolean)) {
      weeks.push(currentWeek);
      currentWeek = new Array(7).fill(null);
    }
    currentWeek[dayOfWeek] = entry;
  });

  if (currentWeek.some(Boolean)) {
    weeks.push(currentWeek);
  }
  return weeks;
}

export default function GithubHeatmap({ onClick }) {
  const [weeks, setWeeks] = useState([]);
  const [totalContributions, setTotalContributions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const scrollContainerRef = useRef(null);

  const username = portfolioData.personal.github.split('/').filter(Boolean).pop();

  useEffect(() => {
    let active = true;

    const fetchContributions = async () => {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        if (
          typeof data?.total?.lastYear !== 'number' ||
          !Array.isArray(data?.contributions) ||
          data.contributions.length === 0
        ) {
          throw new Error('Invalid contribution payload');
        }
        if (active) {
          setWeeks(buildCalendarWeeks(data.contributions));
          setTotalContributions(data.total.lastYear);
        }
      } catch (err) {
        if (active) {
          setWeeks([]);
          setTotalContributions(null);
          setError(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchContributions();
    return () => {
      active = false;
    };
  }, [username]);

  // Scroll to most recent weeks by default once data renders
  useEffect(() => {
    if (!loading && !error && weeks.length > 0 && scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollContainerRef.current.scrollWidth;
    }
  }, [loading, error, weeks]);

  const monthLabels = weeks.map((week, wIdx) => {
    const firstEntry = week.find(Boolean);
    if (!firstEntry) return '';
    const month = new Date(`${firstEntry.date}T00:00:00`).getMonth();
    const prevFirst = wIdx > 0 ? weeks[wIdx - 1].find(Boolean) : null;
    const prevMonth = prevFirst ? new Date(`${prevFirst.date}T00:00:00`).getMonth() : -1;
    return month !== prevMonth ? MONTH_NAMES[month] : '';
  });

  return (
    <div
      onClick={onClick}
      className="glass-bento rounded-2xl p-5 cursor-pointer group relative overflow-hidden flex flex-col justify-between min-h-[220px] hover:border-[#F5A623]/40"
    >
      {/* Top Handle Indicator */}
      <div className="w-8 h-1 rounded-full bg-white/20 mx-auto mb-2"></div>

      <div className="flex items-center justify-between mb-3 text-xs">
        <span className="font-mono-code font-bold text-white/70 tracking-wider uppercase text-[11px] group-hover:text-[#F5A623] transition-colors">
          GITHUB CONTRIBUTIONS
        </span>
        <span className="w-2 h-2 rounded-full bg-[#F5A623] shadow-[0_0_8px_#FFC15E]"></span>
      </div>

      {/* Heatmap Grid / Loading / Error */}
      {loading ? (
        <div className="flex-1 flex items-center justify-center text-xs font-mono-code text-white/40 animate-pulse">
          Loading contributions...
        </div>
      ) : error ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-2 py-6 text-xs font-mono-code">
          <span className="text-white/60">Contribution data unavailable.</span>
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-[#FFC15E] underline hover:text-amber-300"
          >
            View GitHub profile
          </a>
        </div>
      ) : (
        <>
          <div ref={scrollContainerRef} className="overflow-x-auto pb-1 scrollbar-subtle">
            <div className="flex gap-1 text-[10px] text-white/40 font-mono-code mb-2 min-w-max">
              {monthLabels.map((label, idx) => (
                <div key={idx} className="w-2.5 shrink-0 overflow-visible whitespace-nowrap">
                  {label}
                </div>
              ))}
            </div>

            <div className="flex gap-1 min-w-max">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1 shrink-0">
                  {week.map((entry, dIdx) => {
                    const level = getLevelFromEntry(entry);
                    return (
                      <div
                        key={dIdx}
                        title={entry ? `${entry.count} contributions on ${entry.date}` : undefined}
                        className={`w-2.5 h-2.5 rounded-[3px] transition-all hover:scale-125 ${
                          entry ? INTENSITY_CLASSES[level] : 'bg-transparent'
                        }`}
                      ></div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-[10px] font-mono-code text-white/40 mt-3 pt-2 border-t border-white/[0.06]">
            <span>{totalContributions} contributions in the last year</span>
            <div className="flex items-center gap-1">
              <span>Less</span>
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-[2px] bg-white/[0.04]"></span>
                <span className="w-2 h-2 rounded-[2px] bg-emerald-950"></span>
                <span className="w-2 h-2 rounded-[2px] bg-emerald-700"></span>
                <span className="w-2 h-2 rounded-[2px] bg-emerald-500"></span>
                <span className="w-2 h-2 rounded-[2px] bg-[#34d399]"></span>
              </div>
              <span>More</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
