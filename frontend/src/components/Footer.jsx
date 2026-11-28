import React from 'react';
import { Tv, ShieldCheck, Heart, Sparkles, Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-[#0a0d14] text-slate-400 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Description */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Tv className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-white text-base tracking-tight">MTV</span>
                <span className="text-[10px] text-emerald-400 font-mono">v1.0.0</span>
              </div>
              <p className="text-xs text-slate-500">
                Modern Indonesian TV Streaming Architecture
              </p>
            </div>
          </div>

          {/* Technology Badges */}
          <div className="flex items-center gap-3 flex-wrap text-xs text-slate-400">
            <span className="px-2.5 py-1 rounded-lg bg-[#121826] border border-slate-800">
              ⚡ React + Vite
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#121826] border border-slate-800">
              🎨 Tailwind CSS
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#121826] border border-slate-800">
              📡 Node.js Stream Proxy
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#121826] border border-slate-800">
              ⚽ DVB-T2 Terrestrial Feed
            </span>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MTV Streaming. Dibuat dengan referensi arsitektur SubangJobSpace.</p>
          <p className="flex items-center gap-1.5 text-emerald-400/90 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Bebas Acak Sepak Bola (Liga 1, Timnas & UCL)
          </p>
        </div>
      </div>
    </footer>
  );
}
