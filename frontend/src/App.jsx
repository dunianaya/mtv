import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import VideoPlayer from './components/VideoPlayer';
import SidebarDrawer from './components/SidebarDrawer';
import AdminModal from './components/AdminModal';
import { fetchChannels, fetchCategories } from './services/api';
import { Layers } from 'lucide-react';

export default function App() {
  // Default tema terang (light / white)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('mtv_theme') || 'light';
  });

  const [channels, setChannels] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [activeSourceIndex, setActiveSourceIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Sinkronkan class tema pada elemen html <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('mtv_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Muat data saluran dan kategori
  const loadData = async () => {
    try {
      setLoading(true);
      const [chRes, catRes] = await Promise.all([
        fetchChannels(),
        fetchCategories()
      ]);

      if (chRes.success) {
        setChannels(chRes.data);
        if (!selectedChannel) {
          const initial = chRes.data.find(c => c.id === 'sctv') || chRes.data[0];
          setSelectedChannel(initial);
          if (initial?.id === 'trans7' || initial?.id === 'transtv') {
            const idx = initial.sources?.findIndex(s =>
              s.name?.toLowerCase().includes('direct web') || s.url?.includes('20.detik.com/watch')
            );
            if (idx !== -1 && idx !== undefined) setActiveSourceIndex(idx);
          }
        } else {
          const updated = chRes.data.find(c => c.id === selectedChannel.id);
          if (updated) setSelectedChannel(updated);
        }
      }

      if (catRes.success) {
        setCategories(catRes.data);
      }
    } catch (err) {
      console.error('Gagal memuat data channel:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Keyboard shortcut listener (C: toggle sidebar saluran, F: fullscreen)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') {
        return;
      }
      if (e.key === 'c' || e.key === 'C') {
        setIsSidebarOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectChannel = (channel) => {
    setSelectedChannel(channel);
    // Khusus Trans 7 & Trans TV: langsung buka Server 2 (Detik.com Direct Web)
    if (channel?.id === 'trans7' || channel?.id === 'transtv') {
      const detikDirectIdx = channel.sources?.findIndex(s =>
        s.name?.toLowerCase().includes('direct web') || s.name?.includes('Server 2') || s.url?.includes('20.detik.com/watch')
      );
      if (detikDirectIdx !== -1 && detikDirectIdx !== undefined) {
        setActiveSourceIndex(detikDirectIdx);
        return;
      }
    }
    setActiveSourceIndex(0);
  };

  const handleNextServer = () => {
    if (!selectedChannel || !selectedChannel.sources) return;
    const nextIdx = (activeSourceIndex + 1) % selectedChannel.sources.length;
    setActiveSourceIndex(nextIdx);
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-white text-slate-800 dark:bg-[#07090e] dark:text-slate-100 font-sans select-none transition-colors duration-200">
      
      {/* 1. Header (Navbar Simpel dengan Toggle Tema & Server) */}
      <Navbar
        selectedChannel={selectedChannel}
        activeSourceIndex={activeSourceIndex}
        onSelectSource={(idx) => setActiveSourceIndex(idx)}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        isSidebarOpen={isSidebarOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* 2. Main TV Cinema View (Diperbesar 1 Tampilan Penuh Layar) */}
      <main className="flex-1 w-full relative overflow-hidden flex items-center justify-center p-2 sm:p-3.5 bg-slate-100/60 dark:bg-black/40 transition-colors">
        {loading ? (
          <div className="flex flex-col items-center justify-center text-center">
            <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Memuat siaran TV...</p>
          </div>
        ) : selectedChannel ? (
          <div className="w-full h-full max-w-[1920px] flex items-center justify-center relative">
            <VideoPlayer
              channel={selectedChannel}
              activeSourceIndex={activeSourceIndex}
              onNextServer={handleNextServer}
            />

            {/* Floating Quick Toggle Saluran di Layar jika sidebar tertutup */}
            {!isSidebarOpen && (
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="absolute right-4 bottom-14 sm:bottom-6 z-20 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-[#121826]/90 hover:bg-slate-100 dark:hover:bg-[#1b2438] text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700/80 shadow-xl backdrop-blur-md transition-all text-xs font-bold hover:scale-105"
                title="Buka Daftar Saluran TV (Tekan C)"
              >
                <Layers className="w-4 h-4 text-emerald-500" />
                <span className="hidden sm:inline">Pilih Saluran</span>
              </button>
            )}
          </div>
        ) : (
          <div className="text-slate-500 text-sm">Pilih saluran untuk menonton</div>
        )}
      </main>

      {/* 3. Footer Simpel 1 Baris */}
      <footer className="h-7 bg-white dark:bg-[#0a0d14] border-t border-slate-200 dark:border-slate-800/80 px-4 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between flex-shrink-0 transition-colors">
        <div className="flex items-center gap-2 truncate">
          <span className="text-emerald-600 dark:text-emerald-400 font-bold truncate">
            {selectedChannel?.name || 'MTV'}
          </span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline truncate text-slate-600 dark:text-slate-400">
            {selectedChannel?.sources?.[activeSourceIndex]?.name}
          </span>
        </div>

        <div className="flex items-center gap-3 text-[10px]">
          <span className="hidden md:inline">Hotkeys: [C] Saluran | [Spasi] Pause | [F / Klik Ganda] Fullscreen</span>
          <span>© {new Date().getFullYear()} MTV Streaming</span>
        </div>
      </footer>

      {/* 4. Floating Fixed Sidebar Drawer (Daftar Saluran) */}
      <SidebarDrawer
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        channels={channels}
        selectedChannel={selectedChannel}
        onSelectChannel={handleSelectChannel}
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* 5. Admin Panel Modal (Dilindungi Auth Password, Manajemen Server, Auto-Scan & Cron) */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onDataUpdated={loadData}
        currentChannelId={selectedChannel?.id}
      />

    </div>
  );
}
