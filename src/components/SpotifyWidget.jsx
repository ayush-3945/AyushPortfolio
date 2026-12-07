import React, { useState, useEffect } from 'react';
import { getLiveSpotifyStatus } from '../services/spotify';

export default function SpotifyWidget({ onAvailabilityChange }) {
  const [liveData, setLiveData] = useState(null);

  // Poll Spotify API every 8 seconds; render only when live data is returned
  useEffect(() => {
    let isMounted = true;

    const fetchLive = async () => {
      const data = await getLiveSpotifyStatus();
      if (isMounted) {
        setLiveData(data || null);
        if (onAvailabilityChange) {
          onAvailabilityChange(Boolean(data));
        }
      }
    };

    fetchLive();
    const interval = setInterval(fetchLive, 8000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [onAvailabilityChange]);

  if (!liveData) return null;

  const isPlaying = liveData.isPlaying;
  const statusLabel = liveData.statusLabel;

  const handleClick = (e) => {
    e.stopPropagation();
    if (liveData.songUrl) {
      window.open(liveData.songUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      onClick={handleClick}
      title={liveData.songUrl ? 'Click to open on Spotify' : undefined}
      className="glass-bento rounded-2xl p-5 cursor-pointer group flex flex-col justify-between min-h-[140px] relative overflow-hidden select-none hover:border-[#F5A623]/40 transition-all shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
    >
      {/* Top Handle Indicator */}
      <div className="w-8 h-1 rounded-full bg-white/20 mx-auto mb-2"></div>

      <div className="flex items-center justify-between gap-3.5 my-auto">
        {/* Left Glowing Star / Album Art */}
        <div className="relative w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(245,166,35,0.25)] text-black overflow-hidden border border-white/20">
          {liveData.albumArt ? (
            <img src={liveData.albumArt} alt={liveData.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          ) : (
            <span className="text-xl">★</span>
          )}
        </div>

        {/* Middle Track Info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[10px] font-mono-code text-white/40 uppercase tracking-widest mb-0.5">
            {liveData.isLive && <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse shadow-[0_0_6px_#FFC15E]"></span>}
            <span>{statusLabel}</span>
          </div>
          <h4 className="text-white font-extrabold text-sm tracking-tight truncate group-hover:text-[#FFC15E] transition-colors">
            {liveData.title}
          </h4>
          <p className="text-white/60 text-xs truncate mt-0.5 font-medium">
            {liveData.artist}
          </p>
        </div>

        {/* Right Animated Amber Equalizer Bars */}
        <div className="flex items-end gap-[3px] h-4 flex-shrink-0">
          <span className={`w-1 bg-[#F5A623] rounded-full ${isPlaying ? 'eq-bar-1' : 'h-1'}`}></span>
          <span className={`w-1 bg-[#FFC15E] rounded-full ${isPlaying ? 'eq-bar-2' : 'h-2'}`}></span>
          <span className={`w-1 bg-[#F5A623] rounded-full ${isPlaying ? 'eq-bar-3' : 'h-3'}`}></span>
          <span className={`w-1 bg-[#FFC15E] rounded-full ${isPlaying ? 'eq-bar-4' : 'h-1'}`}></span>
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between text-[9px] font-mono-code text-white/30 pt-2 border-t border-white/[0.04]">
        <span>🟢 Real-time Spotify Connected</span>
        <span className="text-[#F5A623] font-semibold">Open on Spotify ↗</span>
      </div>
    </div>
  );
}
