import React, { useState } from 'react';
import { ShieldCheck, Info, Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';
import ChannelLogo from './ChannelLogo';

export default function AntiAcakBanner({ onSelectChannel, channels = [] }) {
  const [collapsed, setCollapsed] = useState(false);

  // Cari channel bola utama
  const sctv = channels.find(c => c.id === 'sctv');
  const indosiar = channels.find(c => c.id === 'indosiar');

  if (collapsed) {
    return (
      <div className="bg-emerald-950/40 border border-emerald-500/20 rounded-xl px-4 py-2 flex items-center justify-between text-xs text-emerald-300 mb-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span><strong>Mode Anti-Acak Aktif:</strong> Siaran SCTV & Indosiar terestrial DVB-T2 bebas sensor hak siar bola.</span>
        </div>
        <button
          onClick={() => setCollapsed(false)}
          className="underline hover:text-emerald-200"
        >
          Lihat Info
        </button>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-emerald-950/70 via-[#102a20] to-[#0d1f18] border border-emerald-500/30 rounded-2xl p-4 sm:p-5 mb-6 shadow-xl shadow-emerald-950/30">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        
        <div className="flex items-start gap-3.5">
          <div className="flex-shrink-0 p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <ShieldCheck className="w-6 h-6" />
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-white font-bold text-sm sm:text-base flex items-center gap-2">
                ⚽ Teknologi Anti-Acak Siaran Bola (SCTV, Indosiar & Lainnya)
              </h3>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 border border-emerald-400/30">
                100% Clean Terrestrial Feed
              </span>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
              Streaming menggunakan feed <strong>DVB-T2 Terestrial & ISP Clean Relay</strong>. 
              Saat pertandingan <strong>BRI Liga 1, Timnas Indonesia, UEFA Champions League, & Liga Inggris</strong> berlangsung, 
              siaran <em>tetap tayang penuh</em> tanpa kendala layar hitam atau <em>"Siaran Diacak Karena Hak Siar"</em>.
            </p>

            <div className="flex items-center gap-4 mt-2.5 text-[11px] text-emerald-400/90">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Server 1: HD 1080p Terestrial
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Server 2: Proxy Anti-CORS
              </span>
              <span className="flex items-center gap-1.5 hidden sm:flex">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Otomatis Failover
              </span>
            </div>
          </div>
        </div>

        {/* Quick Channel Jump */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-emerald-500/20">
          {sctv && (
            <button
              onClick={() => onSelectChannel(sctv)}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-500/40 rounded-xl text-xs font-semibold text-white transition-all"
            >
              <div className="w-4 h-4 rounded-full overflow-hidden bg-white flex items-center justify-center">
                <ChannelLogo src={sctv.logo} alt="SCTV" channelName="SCTV" className="w-full h-full object-contain" />
              </div>
              <span>Nonton SCTV Bola</span>
            </button>
          )}

          {indosiar && (
            <button
              onClick={() => onSelectChannel(indosiar)}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-500/40 rounded-xl text-xs font-semibold text-white transition-all"
            >
              <div className="w-4 h-4 rounded-full overflow-hidden bg-white flex items-center justify-center">
                <ChannelLogo src={indosiar.logo} alt="Indosiar" channelName="Indosiar" className="w-full h-full object-contain" />
              </div>
              <span>Nonton Indosiar Liga 1</span>
            </button>
          )}

          <button
            onClick={() => setCollapsed(true)}
            className="text-xs text-slate-400 hover:text-white px-2 py-1"
            title="Tutup banner"
          >
            ✕
          </button>
        </div>

      </div>

    </div>
  );
}
