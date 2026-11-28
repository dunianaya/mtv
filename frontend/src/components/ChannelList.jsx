import React from 'react';
import ChannelCard from './ChannelCard';
import { Layers, ShieldCheck, Flame } from 'lucide-react';

export default function ChannelList({
  channels = [],
  selectedChannel,
  onSelectChannel,
  categories = [],
  activeCategory,
  onSelectCategory,
  antiAcakOnly,
  setAntiAcakOnly
}) {
  return (
    <div className="w-full">
      {/* Category Tabs Header */}
      <div className="flex items-center justify-between gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none border-b border-slate-800">
        <div className="flex items-center gap-1.5 flex-nowrap">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                    : 'bg-[#121826] text-slate-400 hover:text-slate-200 hover:bg-[#182033]'
                }`}
              >
                {cat.name === 'Bola' && <span className="text-sm">⚽</span>}
                <span>{cat.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-xs text-slate-400 whitespace-nowrap hidden sm:block">
          {channels.length} Saluran
        </span>
      </div>

      {/* Channel Grid */}
      {channels.length === 0 ? (
        <div className="p-8 text-center bg-[#121826]/40 border border-slate-800 rounded-2xl">
          <Layers className="w-8 h-8 text-slate-500 mx-auto mb-2" />
          <h4 className="text-white font-bold text-sm">Tidak Ada Channel Ditemukan</h4>
          <p className="text-slate-400 text-xs mt-1">
            Coba ubah kata kunci pencarian atau ganti kategori.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {channels.map((channel) => (
            <ChannelCard
              key={channel.id}
              channel={channel}
              isSelected={selectedChannel?.id === channel.id}
              onSelect={onSelectChannel}
            />
          ))}
        </div>
      )}
    </div>
  );
}
