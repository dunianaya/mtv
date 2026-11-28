import React from 'react';
import { Server, Zap, ShieldCheck, RefreshCw, Globe2 } from 'lucide-react';

export default function ServerSelector({
  sources = [],
  activeSourceIndex = 0,
  onSelectSource,
  isReloading = false
}) {
  if (!sources || sources.length <= 1) return null;

  return (
    <div className="bg-[#121826] border border-slate-800 rounded-2xl p-4 mt-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs sm:text-sm font-bold text-slate-200">
            Pilihan Server Siaran
          </h4>
          <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-mono">
            {sources.length} Sumber
          </span>
        </div>
        <span className="text-[11px] text-slate-400">
          Jika siaran buffer atau acak, klik server lain:
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {sources.map((source, idx) => {
          const isActive = idx === activeSourceIndex;
          const isProxy = source.isProxyRequired;

          return (
            <button
              key={source.id || idx}
              onClick={() => onSelectSource(idx)}
              className={`flex flex-col text-left p-3 rounded-xl border transition-all relative overflow-hidden ${
                isActive
                  ? 'bg-emerald-950/60 border-emerald-500/80 shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500/50'
                  : 'bg-[#0a0d14]/70 border-slate-800/80 hover:bg-[#161f30] hover:border-slate-700 text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                <span className={`text-xs font-semibold truncate ${isActive ? 'text-emerald-300 font-bold' : 'text-slate-200'}`}>
                  {source.name}
                </span>
                {isActive && (
                  <span className="flex h-2 w-2 relative flex-shrink-0 ml-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                <span className="flex items-center gap-1">
                  {isProxy ? (
                    <ShieldCheck className="w-3 h-3 text-cyan-400" />
                  ) : (
                    <Zap className="w-3 h-3 text-amber-400" />
                  )}
                  {isProxy ? 'Proxy Anti-CORS' : 'Direct Feed'}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                  {source.quality || 'Auto'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
