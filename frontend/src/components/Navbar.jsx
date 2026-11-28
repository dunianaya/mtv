import React from 'react';
import { Tv, Layers, Settings, Sun, Moon } from 'lucide-react';
import ChannelLogo from './ChannelLogo';

export default function Navbar({
  selectedChannel,
  activeSourceIndex,
  onSelectSource,
  onToggleSidebar,
  onOpenAdmin,
  isSidebarOpen,
  theme,
  onToggleTheme
}) {
  const sources = selectedChannel?.sources || [];

  return (
    <header className="h-14 bg-white dark:bg-[#0a0d14]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 px-4 sm:px-6 flex items-center justify-between z-30 select-none flex-shrink-0 transition-colors">
      
      {/* Left: Brand Logo & Channel Info */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-md shadow-emerald-500/20">
            <Tv className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>
          <span className="font-black text-lg tracking-tight bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-white dark:via-slate-200 dark:to-slate-400 bg-clip-text text-transparent">
            MTV
          </span>
        </div>

        {/* Selected Channel Badge */}
        {selectedChannel && (
          <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-200 dark:border-slate-800">
            <div className="w-6 h-6 rounded-md overflow-hidden bg-white p-0.5 shadow-sm border border-slate-200 dark:border-slate-700 flex items-center justify-center flex-shrink-0">
              <ChannelLogo
                src={selectedChannel.logo}
                alt={selectedChannel.name}
                channelName={selectedChannel.name}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-xs font-bold text-slate-800 dark:text-white truncate max-w-[120px] lg:max-w-[180px]">
              {selectedChannel.name}
            </span>
          </div>
        )}
      </div>

      {/* Center: Server Switcher Dropdown */}
      {sources.length > 1 && (
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-[#121826] border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1 transition-colors">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 hidden md:inline">Server:</span>
          <select
            value={activeSourceIndex}
            onChange={(e) => onSelectSource(Number(e.target.value))}
            className="bg-transparent text-emerald-600 dark:text-emerald-400 text-xs font-bold focus:outline-none cursor-pointer pr-1"
          >
            {sources.map((s, idx) => (
              <option key={s.id || idx} value={idx} className="bg-white dark:bg-[#121826] text-slate-800 dark:text-white">
                {s.name} ({s.quality || 'Auto'})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Theme Switcher Toggle (Light / Dark) */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-[#121826] dark:hover:bg-[#182033] border border-slate-200 dark:border-slate-800 transition-all"
          title={theme === 'dark' ? 'Ganti ke Tema Terang (White)' : 'Ganti ke Tema Gelap'}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {/* Toggle Floating Sidebar Channel List */}
        <button
          onClick={onToggleSidebar}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
            isSidebarOpen
              ? 'bg-emerald-500 text-white border-emerald-400 shadow-md shadow-emerald-500/20'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200 dark:bg-[#121826] dark:text-slate-200 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:text-white'
          }`}
          title="Buka / Tutup Daftar Saluran TV"
        >
          <Layers className="w-4 h-4" />
          <span>Saluran TV</span>
        </button>

        {/* Open Admin Panel */}
        <button
          onClick={onOpenAdmin}
          className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 dark:bg-[#121826] dark:hover:bg-[#182033] dark:border-slate-800 dark:hover:border-slate-700 dark:text-slate-300 dark:hover:text-white transition-all"
          title="Buka Panel Admin"
        >
          <Settings className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          <span className="hidden sm:inline">Admin</span>
        </button>
      </div>

    </header>
  );
}
