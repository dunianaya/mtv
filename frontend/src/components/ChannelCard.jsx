import React from 'react';
import { ShieldCheck, Play, Radio } from 'lucide-react';
import ChannelLogo from './ChannelLogo';

export default function ChannelCard({ channel, isSelected, onSelect }) {
  return (
    <div
      onClick={() => onSelect(channel)}
      className={`group cursor-pointer rounded-2xl p-3.5 border transition-all duration-200 relative overflow-hidden flex items-center gap-3.5 select-none ${
        isSelected
          ? 'bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500/50'
          : 'bg-[#121826]/70 border-slate-800/80 hover:bg-[#182033] hover:border-slate-700 hover:shadow-md'
      }`}
    >
      {/* Selection Glow / Bar */}
      {isSelected && (
        <div className="absolute left-0 inset-y-0 w-1 bg-gradient-to-b from-emerald-400 to-teal-500 rounded-r-full"></div>
      )}

      {/* Channel Logo */}
      <div className="relative flex-shrink-0 w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-md border border-slate-700/60 group-hover:scale-105 transition-transform overflow-hidden">
        <ChannelLogo
          src={channel.logo}
          alt={channel.name}
          channelName={channel.name}
          className="w-full h-full object-contain"
        />
        {isSelected && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
        )}
      </div>

      {/* Channel Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          <h4 className={`text-sm font-bold truncate transition-colors ${isSelected ? 'text-emerald-300' : 'text-slate-100 group-hover:text-emerald-400'}`}>
            {channel.name}
          </h4>
          {channel.isAntiAcakBola && (
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold flex items-center gap-0.5" title="Bebas Acak Bola">
              ⚽ Bola
            </span>
          )}
        </div>

        <p className="text-[11px] text-slate-400 truncate mt-0.5">
          {channel.group || channel.category}
        </p>

        <div className="flex items-center gap-2 mt-1.5 text-[10px]">
          <span className="text-slate-500 font-mono">
            {channel.sources?.length || 1} Server
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400">
            {channel.category}
          </span>
        </div>
      </div>

      {/* Play Icon / Active Status Indicator */}
      <div className="flex-shrink-0">
        {isSelected ? (
          <div className="flex items-center gap-0.5 h-4">
            <span className="w-1 bg-emerald-400 rounded-full animate-[bounce_0.8s_infinite_100ms] h-3"></span>
            <span className="w-1 bg-emerald-400 rounded-full animate-[bounce_0.8s_infinite_200ms] h-4"></span>
            <span className="w-1 bg-emerald-400 rounded-full animate-[bounce_0.8s_infinite_300ms] h-2"></span>
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-slate-800/80 group-hover:bg-emerald-500 group-hover:text-white text-slate-400 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100">
            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
          </div>
        )}
      </div>

    </div>
  );
}
