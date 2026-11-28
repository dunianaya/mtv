import React, { useState, useEffect } from 'react';
import {
  X, Server, Plus, Trash2, Edit3, Radar, RefreshCw, CheckCircle2,
  AlertTriangle, Clock, Activity, ShieldCheck, Zap, Globe, Lock, LogOut, KeyRound
} from 'lucide-react';
import { adminApi } from '../services/api';

export default function AdminModal({ isOpen, onClose, onDataUpdated, currentChannelId }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [activeTab, setActiveTab] = useState('manage'); // 'manage' | 'scan' | 'health' | 'cron'
  const [channels, setChannels] = useState([]);
  const [selectedChannelId, setSelectedChannelId] = useState('');
  const [loading, setLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState(null);

  // Form Tambah Server Manual
  const [showAddForm, setShowAddForm] = useState(false);
  const [serverForm, setServerForm] = useState({
    name: '',
    url: '',
    quality: 'HD 1080p',
    isProxyRequired: false
  });

  // State Auto-Scan
  const [scanning, setScanning] = useState(false);
  const [scanResults, setScanResults] = useState(null);

  // State Health Check
  const [healthData, setHealthData] = useState(null);
  const [healthChecking, setHealthChecking] = useState(false);

  // State Cron
  const [cronStatus, setCronStatus] = useState(null);
  const [cronTriggering, setCronTriggering] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const isAuth = adminApi.isAuthenticated();
      setIsAuthenticated(isAuth);
      if (isAuth) {
        loadChannels();
        loadCronStatus();
      }
    }
  }, [isOpen]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!passwordInput) return;
    try {
      setLoginLoading(true);
      setLoginError('');
      const res = await adminApi.login(passwordInput);
      if (res.success) {
        setIsAuthenticated(true);
        setPasswordInput('');
        loadChannels();
        loadCronStatus();
      }
    } catch (err) {
      setLoginError(err.response?.data?.message || 'Password admin salah!');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    adminApi.logout();
    setIsAuthenticated(false);
    setPasswordInput('');
    setChannels([]);
  };

  const loadChannels = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getChannels();
      if (res.success && res.data.length > 0) {
        setChannels(res.data);
        if (!selectedChannelId) {
          const match = res.data.find(c => c.id === currentChannelId);
          setSelectedChannelId(match ? match.id : res.data[0].id);
        }
      }
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
      } else {
        console.error('Error load channels:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  const loadCronStatus = async () => {
    try {
      const res = await adminApi.getCronStatus();
      if (res.success) {
        setCronStatus(res.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const selectedChannel = channels.find(c => c.id === selectedChannelId) || channels[0];

  // Handle Tambah Server Manual
  const handleAddServer = async (e) => {
    e.preventDefault();
    if (!serverForm.url) return;

    try {
      setLoading(true);
      const targetChannelId = selectedChannelId || selectedChannel?.id;
      const res = await adminApi.addServer(targetChannelId, serverForm);
      if (res.success) {
        setActionMessage({ type: 'success', text: `Server baru berhasil ditambahkan!` });
        setShowAddForm(false);
        setServerForm({ name: '', url: '', quality: 'HD 1080p', isProxyRequired: false });
        await loadChannels();
        if (onDataUpdated) onDataUpdated();
      }
    } catch (err) {
      setActionMessage({ type: 'error', text: err.response?.data?.message || err.message });
    } finally {
      setLoading(false);
    }
  };

  // Handle Hapus Server
  const handleDeleteServer = async (serverId) => {
    if (!confirm('Hapus server ini dari channel?')) return;
    try {
      setLoading(true);
      const targetChannelId = selectedChannelId || selectedChannel?.id;
      const res = await adminApi.deleteServer(targetChannelId, serverId);
      if (res.success) {
        setActionMessage({ type: 'success', text: 'Server berhasil dihapus!' });
        await loadChannels();
        if (onDataUpdated) onDataUpdated();
      }
    } catch (err) {
      setActionMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  // Handle Auto-Scan Server Baru
  const handleStartAutoScan = async () => {
    const targetChannelId = selectedChannelId || selectedChannel?.id || currentChannelId || 'sctv';
    try {
      setScanning(true);
      setScanResults(null);
      const res = await adminApi.scanNewServers(targetChannelId);
      setScanResults(res);
    } catch (err) {
      setActionMessage({ type: 'error', text: `Gagal scan server: ${err.response?.data?.message || err.message}` });
    } finally {
      setScanning(false);
    }
  };

  // 1-Click Apply Discovered Server
  const handleApplyDiscovered = async (server) => {
    try {
      setLoading(true);
      const targetChannelId = selectedChannelId || selectedChannel?.id;
      const res = await adminApi.applyServer(targetChannelId, server);
      if (res.success) {
        setActionMessage({ type: 'success', text: `Berhasil menambahkan server ${server.name}!` });
        await loadChannels();
        setScanResults(prev => prev ? {
          ...prev,
          newServers: prev.newServers.filter(s => s.url !== server.url)
        } : null);
        if (onDataUpdated) onDataUpdated();
      }
    } catch (err) {
      setActionMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  // Handle Health Check
  const handleHealthCheck = async () => {
    try {
      setHealthChecking(true);
      const res = await adminApi.healthCheckAll();
      if (res.success) {
        setHealthData(res.report);
      }
    } catch (err) {
      setActionMessage({ type: 'error', text: err.message });
    } finally {
      setHealthChecking(false);
    }
  };

  // Handle Trigger Cron Manual
  const handleTriggerCron = async () => {
    try {
      setCronTriggering(true);
      const res = await adminApi.triggerCron();
      if (res.success) {
        setActionMessage({ type: 'success', text: res.message });
        setTimeout(loadCronStatus, 3000);
      }
    } catch (err) {
      setActionMessage({ type: 'error', text: err.message });
    } finally {
      setCronTriggering(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#0f1422] border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] transition-colors">
        
        {/* Header Modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#121826]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-800 dark:text-white">
                Admin Panel - Manajemen Server Streaming
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Kelola sumber stream, auto-scan server baru tanpa riset manual, dan pantau cron job.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-red-500 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-all"
                title="Keluar Admin"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200 dark:hover:text-white dark:hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action Alert Banner */}
        {actionMessage && (
          <div className={`px-6 py-2.5 text-xs flex items-center justify-between ${
            actionMessage.type === 'success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300 border-b border-emerald-200 dark:border-emerald-800' : 'bg-red-50 text-red-700 dark:bg-red-950/80 dark:text-red-300 border-b border-red-200 dark:border-red-800'
          }`}>
            <span>{actionMessage.text}</span>
            <button onClick={() => setActionMessage(null)} className="text-slate-400 hover:text-slate-700 dark:hover:text-white">✕</button>
          </div>
        )}

        {/* TAMPILAN LOGIN ADMIN JIKA BELUM TERAUTENTIKASI */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 flex items-center justify-center mb-4 shadow-lg">
              <Lock className="w-8 h-8" />
            </div>

            <h3 className="text-lg font-bold text-slate-800 dark:text-white">
              Autentikasi Administrator
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
              Masukkan password admin untuk mengakses pengaturan server dan fitur auto-scan. <em>(Password default: <code>admin</code>)</em>
            </p>

            <form onSubmit={handleLogin} className="w-full max-w-xs mt-6 space-y-3">
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder="Masukkan password admin..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0a0d14] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white text-xs sm:text-sm rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-emerald-500"
                  autoFocus
                  required
                />
              </div>

              {loginError && (
                <p className="text-xs text-red-500 font-semibold">{loginError}</p>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md transition-all"
              >
                {loginLoading ? 'Memverifikasi...' : 'Masuk Panel Admin'}
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Tab Navigation */}
            <div className="flex items-center gap-2 px-6 pt-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0e1320]">
              <button
                onClick={() => setActiveTab('manage')}
                className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'manage'
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Server className="w-4 h-4" />
                Manajemen Server
              </button>

              <button
                onClick={() => { setActiveTab('scan'); if (!scanResults) handleStartAutoScan(); }}
                className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'scan'
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Radar className="w-4 h-4 text-cyan-500" />
                <span>🔍 Auto-Scan Server Baru</span>
              </button>

              <button
                onClick={() => { setActiveTab('health'); if (!healthData) handleHealthCheck(); }}
                className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'health'
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Activity className="w-4 h-4" />
                Health Check
              </button>

              <button
                onClick={() => { setActiveTab('cron'); loadCronStatus(); }}
                className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'cron'
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Clock className="w-4 h-4" />
                Cron Jobs
              </button>
            </div>

            {/* Tab Contents */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* TAB 1: MANAJEMEN SERVER */}
              {activeTab === 'manage' && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 dark:bg-[#121826] p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400">Pilih Channel:</label>
                      <select
                        value={selectedChannelId || selectedChannel?.id || ''}
                        onChange={(e) => {
                          setSelectedChannelId(e.target.value);
                          setShowAddForm(false);
                        }}
                        className="bg-white dark:bg-[#0a0d14] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white text-xs sm:text-sm font-bold rounded-xl px-3 py-2 focus:outline-none focus:border-emerald-500"
                      >
                        {channels.map((ch) => (
                          <option key={ch.id} value={ch.id}>
                            {ch.name} ({ch.sources?.length || 0} Server)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md transition-all"
                      >
                        <Plus className="w-4 h-4" />
                        Tambah Server Baru
                      </button>

                      <button
                        onClick={() => { setActiveTab('scan'); handleStartAutoScan(); }}
                        className="flex items-center gap-1.5 px-3.5 py-2 bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 text-cyan-600 dark:text-cyan-300 text-xs font-bold rounded-xl transition-all"
                      >
                        <Radar className="w-4 h-4" />
                        Auto-Scan
                      </button>
                    </div>
                  </div>

                  {/* Form Tambah Server Manual */}
                  {showAddForm && (
                    <form onSubmit={handleAddServer} className="bg-slate-50 dark:bg-[#121826] p-4 sm:p-5 rounded-2xl border border-emerald-500/40 space-y-4">
                      <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                        <Plus className="w-4 h-4" /> Tambah Server Baru untuk {selectedChannel?.name}
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Nama Server / Label</label>
                          <input
                            type="text"
                            placeholder="Contoh: Server 5 (Clean Feed DVB-T2)"
                            value={serverForm.name}
                            onChange={(e) => setServerForm({ ...serverForm, name: e.target.value })}
                            className="w-full mt-1 bg-white dark:bg-[#0a0d14] border border-slate-300 dark:border-slate-700 text-xs rounded-xl px-3 py-2 text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Resolusi / Kualitas</label>
                          <input
                            type="text"
                            placeholder="1080p HD / 720p / Auto"
                            value={serverForm.quality}
                            onChange={(e) => setServerForm({ ...serverForm, quality: e.target.value })}
                            className="w-full mt-1 bg-white dark:bg-[#0a0d14] border border-slate-300 dark:border-slate-700 text-xs rounded-xl px-3 py-2 text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">URL Stream HLS (.m3u8)</label>
                        <input
                          type="url"
                          placeholder="https://.../index.m3u8"
                          value={serverForm.url}
                          onChange={(e) => setServerForm({ ...serverForm, url: e.target.value })}
                          className="w-full mt-1 bg-white dark:bg-[#0a0d14] border border-slate-300 dark:border-slate-700 text-xs rounded-xl px-3 py-2 text-slate-800 dark:text-white font-mono focus:outline-none focus:border-emerald-500"
                          required
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="isProxyRequired"
                          checked={serverForm.isProxyRequired}
                          onChange={(e) => setServerForm({ ...serverForm, isProxyRequired: e.target.checked })}
                          className="rounded accent-emerald-500"
                        />
                        <label htmlFor="isProxyRequired" className="text-xs text-slate-600 dark:text-slate-300">
                          Gunakan Proxy Backend MTV (Anti-CORS & Referrer Spoofing)
                        </label>
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowAddForm(false)}
                          className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white"
                        >
                          Batal
                        </button>
                        <button
                          type="submit"
                          disabled={loading}
                          className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-md transition-all"
                        >
                          {loading ? 'Menyimpan...' : 'Simpan Server'}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Daftar Server Aktif */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Daftar Server Aktif ({selectedChannel?.sources?.length || 0})
                    </h4>

                    {(!selectedChannel?.sources || selectedChannel.sources.length === 0) ? (
                      <p className="text-xs text-slate-500 p-4 bg-slate-50 dark:bg-[#121826] rounded-xl text-center">
                        Belum ada server untuk channel ini.
                      </p>
                    ) : (
                      selectedChannel.sources.map((source, idx) => (
                        <div
                          key={source.id || idx}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-slate-50 dark:bg-[#121826] border border-slate-200 dark:border-slate-800 rounded-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all"
                        >
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-slate-800 dark:text-white">
                                {source.name}
                              </span>
                              <span className="text-[10px] px-2 py-0.2 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono">
                                {source.quality || 'Auto'}
                              </span>
                              {source.isProxyRequired && (
                                <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">
                                  Proxy Anti-CORS
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono truncate mt-1">
                              {source.url}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 self-end sm:self-center">
                            <button
                              onClick={() => handleDeleteServer(source.id)}
                              className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 dark:text-red-400 border border-red-500/20 transition-all"
                              title="Hapus server ini"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: AUTO-SCAN SERVER BARU */}
              {activeTab === 'scan' && (
                <div className="space-y-5">
                  <div className="bg-gradient-to-r from-cyan-50 to-slate-50 dark:from-cyan-950/60 dark:to-slate-900 p-5 rounded-2xl border border-cyan-200 dark:border-cyan-500/30">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h4 className="text-sm font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
                          <Radar className="w-4 h-4 text-cyan-500" />
                          Auto-Scan & Discovery Server Baru Otomatis
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-xl">
                          Sistem otomatis menelusuri playlist IPTV dan origin relay untuk menemukan link streaming aktif yang belum terdaftar. Admin <strong>tidak perlu lagi mencari link m3u8 secara manual</strong>!
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={selectedChannelId || selectedChannel?.id || ''}
                          onChange={(e) => setSelectedChannelId(e.target.value)}
                          className="bg-white dark:bg-[#0a0d14] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white text-xs font-bold rounded-xl px-3 py-2"
                        >
                          {channels.map((ch) => (
                            <option key={ch.id} value={ch.id}>
                              {ch.name}
                            </option>
                          ))}
                        </select>

                        <button
                          onClick={handleStartAutoScan}
                          disabled={scanning}
                          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-white text-xs font-bold rounded-xl shadow-md transition-all whitespace-nowrap"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${scanning ? 'animate-spin' : ''}`} />
                          {scanning ? 'Memindai...' : 'Mulai Scan Sekarang'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {scanning && (
                    <div className="p-8 text-center bg-slate-50 dark:bg-[#121826] rounded-2xl border border-slate-200 dark:border-slate-800">
                      <div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin mx-auto mb-3"></div>
                      <h4 className="text-slate-800 dark:text-white text-xs font-bold">Sedang memindai playlist dan menguji konektivitas server...</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Menguji respon HTTP dan validitas paket data HLS .m3u8</p>
                    </div>
                  )}

                  {scanResults && !scanning && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>
                          Ditemukan <strong>{scanResults.foundWorking}</strong> server baru yang aktif untuk <strong>{scanResults.channelName}</strong>:
                        </span>
                      </div>

                      {scanResults.newServers.length === 0 ? (
                        <div className="p-6 bg-slate-50 dark:bg-[#121826] rounded-xl border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
                          Semua server aktif yang ditemukan sudah terpasang di channel ini, atau tidak ada server baru yang merespon.
                        </div>
                      ) : (
                        scanResults.newServers.map((srv, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50 dark:bg-[#121826] border border-cyan-200 dark:border-cyan-500/30 rounded-xl hover:border-cyan-400 transition-all"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-slate-800 dark:text-white">
                                  {srv.name}
                                </span>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-400 font-mono font-bold flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                  ONLINE ({srv.latencyMs}ms)
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono truncate mt-1">
                                {srv.url}
                              </p>
                            </div>

                            <button
                              onClick={() => handleApplyDiscovered(srv)}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg shadow-md transition-all self-end sm:self-center"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              Tambah ke Channel
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: HEALTH CHECK */}
              {activeTab === 'health' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-slate-50 dark:bg-[#121826] p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-white">Uji Kesehatan Semua Server TV</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Memeriksa apakah server siaran merespon status 200 OK secara real-time.</p>
                    </div>
                    <button
                      onClick={handleHealthCheck}
                      disabled={healthChecking}
                      className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${healthChecking ? 'animate-spin' : ''}`} />
                      {healthChecking ? 'Menguji...' : 'Uji Ulang Semua'}
                    </button>
                  </div>

                  {healthData && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {healthData.map((item) => (
                        <div key={item.channelId} className="p-3.5 bg-slate-50 dark:bg-[#121826] border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-800 dark:text-white">{item.channelName}</span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              item.hasOnlineServer ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-400'
                            }`}>
                              {item.hasOnlineServer ? 'AKTIF' : 'SEMUA OFFLINE'}
                            </span>
                          </div>
                          <div className="space-y-1">
                            {item.sources.map((s, idx) => (
                              <div key={idx} className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                                <span className="truncate max-w-[200px]">{s.name}</span>
                                <span className={s.online ? 'text-emerald-600 dark:text-emerald-400 font-mono' : 'text-red-500 font-mono'}>
                                  {s.online ? `${s.latencyMs}ms` : 'OFFLINE'}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: CRON JOBS */}
              {activeTab === 'cron' && (
                <div className="space-y-5">
                  <div className="bg-slate-50 dark:bg-[#121826] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-500 border border-amber-500/30">
                          <Clock className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-800 dark:text-white">Status Cron Job Auto-Scan Server</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Latar belakang otomatis yang menguji dan mencari server cadangan baru secara berkala.
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={handleTriggerCron}
                        disabled={cronTriggering}
                        className="flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl shadow-md transition-all"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${cronTriggering ? 'animate-spin' : ''}`} />
                        {cronTriggering ? 'Menjalankan...' : 'Jalankan Scan Sekarang'}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      <div className="p-3 bg-white dark:bg-[#0a0d14] rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Jadwal Interval</span>
                        <span className="text-sm font-bold text-slate-800 dark:text-white">
                          Setiap {cronStatus?.intervalHours || 6} Jam
                        </span>
                      </div>

                      <div className="p-3 bg-white dark:bg-[#0a0d14] rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Status Terakhir</span>
                        <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                          {cronStatus?.status || 'Siap'}
                        </span>
                      </div>

                      <div className="p-3 bg-white dark:bg-[#0a0d14] rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Terakhir Dijalankan</span>
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                          {cronStatus?.lastRun ? new Date(cronStatus.lastRun).toLocaleString('id-ID') : 'Belum dijalankan'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-100 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    💡 <strong>Tips Menjalankan Mandiri via Windows Task Scheduler / Terminal:</strong><br />
                    Anda juga dapat menjalankan update server secara terjadwal menggunakan file <code>update-servers.bat</code> yang telah disediakan di folder <code>mtv/</code>.
                  </div>
                </div>
              )}

            </div>
          </>
        )}

        {/* Footer Modal */}
        <div className="px-6 py-3.5 bg-slate-50 dark:bg-[#121826] border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white text-xs font-bold rounded-xl transition-all"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
}
