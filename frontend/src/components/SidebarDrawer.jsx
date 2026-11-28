import React, { useState } from 'react';
import { X, Search, Layers, Play } from 'lucide-react';
import ChannelLogo from './ChannelLogo';

export default function SidebarDrawer({
  isOpen,
  onClose,
  channels = [],
  selectedChannel,
  onSelectChannel,
  categories = [],
  activeCategory,
  onSelectCategory
}) {
  const [search, setSearch] = useState('');

  const filtered = channels.filter(ch => {
    if (activeCategory === 'Bola') {
      if (!ch.isAntiAcakBola && ch.category !== 'Bola') return false;
    } else if (activeCategory !== 'Semua') {
      if (ch.category?.toLowerCase() !== activeCategory?.toLowerCase()) return false;
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        ch.name.toLowerCase().includes(q) ||
        (ch.code && ch.code.toLowerCase().includes(q)) ||
        (ch.group && ch.group.toLowerCase().includes(q))
      );
    }
    return true;
  });

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity"
      />

      {/* Floating Fixed Drawer Sidebar */}
      <aside className="fixed inset-y-0 right-0 z-50 w-80 sm:w-96 bg-white dark:bg-[#0c101c]/95 backdrop-blur-2xl border-l border-slate-200 dark:border-slate-800/90 shadow-2xl flex flex-col animate-in slide-in-from-right duration-200 transition-colors">
        
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-[#0e1322]">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-500" />
            <h3 className="font-extrabold text-sm text-slate-800 dark:text-white">Daftar Saluran TV</h3>
            <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-400 px-2 py-0.5 rounded-full font-mono">
              {filtered.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-200 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-all"
            title="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Input */}
        <div className="p-3 border-b border-slate-200 dark:border-slate-800/60 bg-white dark:bg-[#0a0d14]/70">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari channel (SCTV, Indosiar, dll)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 dark:bg-[#121826] border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-white text-xs rounded-xl pl-9 pr-3 py-2 focus:outline-none focus:border-emerald-500 transition-all placeholder:text-slate-400"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="px-3 py-2 flex items-center gap-1.5 overflow-x-auto border-b border-slate-200 dark:border-slate-800/60 scrollbar-none bg-slate-50 dark:bg-[#0a0d14]/40">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20'
                    : 'bg-slate-200/70 text-slate-600 hover:text-slate-900 dark:bg-[#121826] dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Scrollable Channel Items List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              Tidak ada channel ditemukan.
            </div>
          ) : (
            filtered.map((channel) => {
              const isSelected = selectedChannel?.id === channel.id;
              return (
                <div
                  key={channel.id}
                  onClick={() => {
                    onSelectChannel(channel);
                    if (window.innerWidth < 640) onClose();
                  }}
                  className={`group cursor-pointer rounded-xl p-2.5 border transition-all duration-150 flex items-center gap-3 select-none ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-500 shadow-sm ring-1 ring-emerald-500/30 dark:bg-emerald-950/50 dark:border-emerald-500 dark:ring-emerald-500/40'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100 hover:border-slate-300 dark:bg-[#121826]/70 dark:border-slate-800/80 dark:hover:bg-[#182033] dark:hover:border-slate-700'
                  }`}
                >
                  {/* Channel Logo */}
                  <div className="relative flex-shrink-0 w-10 h-10 rounded-lg bg-white p-1 flex items-center justify-center border border-slate-200 dark:border-slate-700 shadow-sm group-hover:scale-105 transition-transform overflow-hidden">
                    <ChannelLogo
                      src={channel.logo}
                      alt={channel.name}
                      channelName={channel.name}
                      className="w-full h-full object-contain"
                    />
                    {isSelected && (
                      <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                      </span>
                    )}
                  </div>

                  {/* Channel Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className={`text-xs font-bold truncate ${isSelected ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400'}`}>
                        {channel.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                      <span>{channel.category}</span>
                      <span>•</span>
                      <span className="font-mono">{channel.sources?.length || 1} Server</span>
                    </div>
                  </div>

                  {/* Status Indicator */}
                  <div className="flex-shrink-0">
                    {isSelected ? (
                      <div className="flex items-center gap-0.5 h-3">
                        <span className="w-1 bg-emerald-500 rounded-full animate-[bounce_0.8s_infinite_100ms] h-2.5"></span>
                        <span className="w-1 bg-emerald-500 rounded-full animate-[bounce_0.8s_infinite_200ms] h-3"></span>
                        <span className="w-1 bg-emerald-500 rounded-full animate-[bounce_0.8s_infinite_300ms] h-2"></span>
                      </div>
                    ) : (
                      <Play className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-500 transition-colors" />
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

      </aside>
    </>
  );
}
