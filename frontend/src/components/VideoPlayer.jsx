import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Play, Pause, Volume2, VolumeX, Maximize, Minimize,
  RefreshCw, Radio, AlertCircle, Settings, Server, Expand, ExternalLink
} from 'lucide-react';
import { resolveApiUrl } from '../services/api';

export default function VideoPlayer({
  channel,
  activeSourceIndex = 0,
  onNextServer
}) {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const containerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showUnmutePrompt, setShowUnmutePrompt] = useState(true);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [qualities, setQualities] = useState([]);
  const [currentQuality, setCurrentQuality] = useState(-1);
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const controlsTimeoutRef = useRef(null);

  // Auto-refresh watchdog state jika dalam 6 detik belum tampil
  const [countdown, setCountdown] = useState(null);
  const sixSecTimerRef = useRef(null);
  const countdownIntervalRef = useRef(null);

  const currentSource = channel?.sources?.[activeSourceIndex] || channel?.sources?.[0];
  const streamUrl = resolveApiUrl(currentSource?.url);
  const isEmbed = Boolean(
    currentSource?.isEmbed ||
    (streamUrl && (
      streamUrl.includes('vidio.com/live/') ||
      streamUrl.includes('detik.com') ||
      streamUrl.includes('/embed') ||
      streamUrl.includes('/watch/')
    ))
  );

  // Handler: Buka di Tab Baru + Auto Fullscreen Browser (F11) saat user klik
  const handleOpenTabWithFullscreen = useCallback(() => {
    const targetUrl = streamUrl?.includes('detik')
      ? (streamUrl.includes('transtv')
          ? 'https://20.detik.com/watch/livestreaming-transtv?smartautoplay=true'
          : 'https://20.detik.com/watch/livestreaming-trans7?smartautoplay=true')
      : streamUrl;

    if (targetUrl) {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }

    // Aktifkan mode layar penuh browser (F11)
    try {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        const docEl = document.documentElement;
        if (docEl.requestFullscreen) {
          docEl.requestFullscreen().catch(() => {});
        } else if (docEl.webkitRequestFullscreen) {
          docEl.webkitRequestFullscreen();
        } else if (docEl.msRequestFullscreen) {
          docEl.msRequestFullscreen();
        }
      }
    } catch (e) {
      console.warn('Fullscreen request:', e);
    }
  }, [streamUrl]);

  // Bersihkan semua timer watchdog
  const clearAutoRefreshTimers = useCallback(() => {
    if (sixSecTimerRef.current) {
      clearTimeout(sixSecTimerRef.current);
      sixSecTimerRef.current = null;
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    setCountdown(null);
  }, []);

  // Mulai watchdog 6 detik (khusus video HLS stream)
  const startWatchdog = useCallback(() => {
    clearAutoRefreshTimers();
    if (isEmbed) return;

    sixSecTimerRef.current = setTimeout(() => {
      // Jika dalam 6 detik video belum play atau masih loading / error
      const vid = videoRef.current;
      const isActuallyPlaying = vid && !vid.paused && vid.currentTime > 0;
      if (!isActuallyPlaying) {
        let count = 3;
        setCountdown(3);
        countdownIntervalRef.current = setInterval(() => {
          count -= 1;
          if (count > 0) {
            setCountdown(count);
          } else {
            clearAutoRefreshTimers();
            // Eksekusi auto refresh: alih ke server berikutnya jika ada, atau reload
            if (typeof onNextServer === 'function' && (channel?.sources?.length || 0) > 1) {
              onNextServer();
            } else if (streamUrl) {
              loadStream(streamUrl);
            }
          }
        }, 1000);
      }
    }, 6000);
  }, [clearAutoRefreshTimers, onNextServer, channel?.sources?.length, streamUrl, isEmbed]);

  // Track Fullscreen status change
  useEffect(() => {
    const handleFsChange = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement;
      const isNowFs = Boolean(fsEl);
      setIsFullscreen(isNowFs);
      if (isNowFs) {
        // Saat masuk mode layar penuh, sembunyikan semua tombol dalam 1 detik agar layar bersih
        if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
        controlsTimeoutRef.current = setTimeout(() => {
          setControlsVisible(false);
        }, 1200);
      }
    };

    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('webkitfullscreenchange', handleFsChange);
    document.addEventListener('mozfullscreenchange', handleFsChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('webkitfullscreenchange', handleFsChange);
      document.removeEventListener('mozfullscreenchange', handleFsChange);
    };
  }, []);

  const loadStream = useCallback((url) => {
    if (!url) return;

    if (url.includes('vidio.com/live/') || url.includes('detik.com') || url.includes('/embed') || url.includes('/watch/')) {
      setIsLoading(false);
      setHasError(false);
      clearAutoRefreshTimers();
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      return;
    }

    if (!videoRef.current) return;

    setIsLoading(true);
    setHasError(false);
    setErrorMessage('');
    startWatchdog();

    const video = videoRef.current;

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const HlsClass = window.Hls;

    if (HlsClass && HlsClass.isSupported()) {
      const hls = new HlsClass({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 30,
        maxBufferLength: 20,
        maxMaxBufferLength: 40,
        fragLoadingTimeOut: 15000,
        manifestLoadingTimeOut: 15000,
        xhrSetup: (xhr) => {
          xhr.withCredentials = false;
        }
      });

      hlsRef.current = hls;
      hls.loadSource(url);
      hls.attachMedia(video);

      hls.on(HlsClass.Events.MANIFEST_PARSED, (event, data) => {
        setIsLoading(false);
        const mapped = data.levels.map((level, idx) => ({
          id: idx,
          height: level.height || 'HD',
          bitrate: Math.round(level.bitrate / 1000)
        }));
        setQualities(mapped);

        video.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {
          video.muted = true;
          setIsMuted(true);
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        });
      });

      hls.on(HlsClass.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case HlsClass.ErrorTypes.NETWORK_ERROR:
              hls.startLoad();
              break;
            case HlsClass.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            default:
              hls.destroy();
              setHasError(true);
              setErrorMessage('Server siaran ini offline atau diacak. Silakan klik tombol di bawah untuk ganti server.');
              setIsLoading(false);
              break;
          }
        }
      });

    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url;
      video.addEventListener('loadedmetadata', () => {
        setIsLoading(false);
        video.play().then(() => setIsPlaying(true)).catch(() => {
          video.muted = true;
          setIsMuted(true);
          video.play().catch(() => {});
        });
      });
      video.addEventListener('error', () => {
        setHasError(true);
        setErrorMessage('Gagal memuat siaran. Silakan beralih ke server cadangan.');
        setIsLoading(false);
      });
    } else {
      setHasError(true);
      setErrorMessage('Browser tidak mendukung pemutaran HLS live stream.');
      setIsLoading(false);
    }
  }, [startWatchdog]);

  useEffect(() => {
    if (streamUrl) {
      loadStream(streamUrl);
    }
    return () => {
      clearAutoRefreshTimers();
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [channel?.id, activeSourceIndex, streamUrl, loadStream, clearAutoRefreshTimers]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        setHasError(false);
      }).catch(err => console.error(err));
    }
  };

  const handleUnmute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = false;
    setIsMuted(false);
    setShowUnmutePrompt(false);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !videoRef.current.muted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) setShowUnmutePrompt(false);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      if (val > 0 && isMuted) {
        videoRef.current.muted = false;
        setIsMuted(false);
        setShowUnmutePrompt(false);
      }
    }
  };

  // Robust Fullscreen Toggle
  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;

    const isFs = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement;

    if (!isFs) {
      if (el.requestFullscreen) {
        el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      } else if (el.mozRequestFullScreen) {
        el.mozRequestFullScreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
      }
    }
  };

  const changeQuality = (levelIndex) => {
    if (hlsRef.current) {
      hlsRef.current.currentLevel = levelIndex;
      setCurrentQuality(levelIndex);
      setShowQualityMenu(false);
    }
  };

  const handleMouseMove = () => {
    setControlsVisible(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      // Sembunyikan kontrol otomatis setelah 2.5 detik idle (baik di video maupun embed/fullscreen)
      setControlsVisible(false);
    }, 2500);
  };

  const handleContainerMouseLeave = () => {
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    setControlsVisible(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleContainerMouseLeave}
      className="relative w-full h-full bg-black rounded-2xl overflow-hidden shadow-2xl border border-slate-300 dark:border-slate-800/80 group select-none flex items-center justify-center transition-colors"
    >
      {isEmbed ? (
        <iframe
          key={streamUrl}
          src={streamUrl}
          className="w-full h-full border-0 select-none bg-black"
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="no-referrer"
          title={channel?.name || 'Live TV'}
          onLoad={() => {
            setIsLoading(false);
            setHasError(false);
            clearAutoRefreshTimers();
          }}
        />
      ) : (
        <video
          ref={videoRef}
          playsInline
          className="w-full h-full object-contain cursor-pointer"
          onClick={togglePlay}
          onDoubleClick={toggleFullscreen}
          onWaiting={() => setIsLoading(true)}
          onPlaying={() => {
            setIsLoading(false);
            setIsPlaying(true);
            setHasError(false);
            clearAutoRefreshTimers();
          }}
          onTimeUpdate={() => {
            if (videoRef.current && videoRef.current.currentTime > 0) {
              clearAutoRefreshTimers();
            }
          }}
        />
      )}

      {/* Counting Refresh Auto Watchdog di Pojok Bawah Kiri Frame */}
      {countdown !== null && (
        <div className="absolute bottom-16 sm:bottom-14 left-4 z-40 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-900/95 text-amber-400 border border-amber-500/50 shadow-2xl backdrop-blur-md animate-pulse pointer-events-none select-none">
          <RefreshCw className="w-4 h-4 text-amber-400 animate-spin" />
          <div className="text-xs font-bold text-white flex items-center gap-1.5">
            <span>Siaran belum tampil, refresh otomatis dalam</span>
            <span className="font-mono text-amber-400 text-sm font-extrabold bg-amber-500/20 px-2 py-0.5 rounded border border-amber-500/40">
              {countdown}
            </span>
          </div>
        </div>
      )}

      {/* Loading Spinner */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm pointer-events-none z-20">
          <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
          <p className="text-white text-xs sm:text-sm mt-3 font-medium flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            Menghubungkan ke siaran langsung {channel?.name}...
          </p>
        </div>
      )}

      {/* Error Fallback Banner */}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/95 p-6 text-center z-20">
          <div className="p-3 bg-red-500/10 text-red-400 rounded-2xl mb-3 border border-red-500/20">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h4 className="text-white font-bold text-base sm:text-lg mb-1">
            Siaran Terputus / Diacak
          </h4>
          <p className="text-slate-400 text-xs sm:text-sm max-w-md mb-4 leading-relaxed">
            {errorMessage}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => loadStream(streamUrl)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold transition-all border border-slate-700"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Muat Ulang
            </button>

            {onNextServer && (
              <button
                onClick={onNextServer}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-emerald-600/30"
              >
                <Server className="w-3.5 h-3.5" />
                Beralih ke Server Cadangan
              </button>
            )}
          </div>
        </div>
      )}

      {/* Unmute Floating Banner */}
      {showUnmutePrompt && isPlaying && isMuted && (
        <div
          onClick={handleUnmute}
          className="absolute top-4 left-1/2 -translate-x-1/2 z-30 cursor-pointer bg-emerald-600/95 hover:bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-black/40 flex items-center gap-2 backdrop-blur-md border border-emerald-400/40 animate-bounce"
        >
          <VolumeX className="w-4 h-4" />
          <span>Klik untuk mengaktifkan suara siaran 🔊</span>
        </div>
      )}

      {/* Sensor Hover Bagian Atas untuk Layar Penuh (Tinggi 90px) */}
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setControlsVisible(true)}
        className="absolute top-0 inset-x-0 h-24 z-20 pointer-events-auto"
      />

      {/* Top Floating Bar: Live badge & Obvious Fullscreen button */}
      <div
        onMouseEnter={() => {
          setControlsVisible(true);
          if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
        }}
        onMouseLeave={() => {
          if (isFullscreen) {
            if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
            controlsTimeoutRef.current = setTimeout(() => setControlsVisible(false), 800);
          }
        }}
        className={`absolute top-3 left-3 right-3 flex items-center justify-between z-30 transition-all duration-300 ${
          controlsVisible
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-2'
        }`}
      >
        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600/90 text-white text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            LIVE
          </span>

          <span className="px-2.5 py-1 rounded-full bg-black/60 text-slate-200 text-xs font-bold backdrop-blur-md border border-white/10">
            {channel?.name}
          </span>
        </div>

        {/* Top-Right Action Controls (Fullscreen Mode, Buka di Tab Baru, Reload & Ganti Server) */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Tombol kecil ERR_CONNECTION_RESET di sebelah Buka di Tab Baru */}
          {(streamUrl?.includes('detik') || streamUrl?.includes('vidio')) && (
            <button
              onClick={handleOpenTabWithFullscreen}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/90 hover:bg-amber-400 text-slate-950 backdrop-blur-md transition-all border border-amber-300 text-[11px] font-black shadow-lg shadow-amber-500/25 hover:scale-105"
              title="Mengalami kendala ERR_CONNECTION_RESET? Klik untuk Buka di Tab Baru + Otomatis Fullscreen (F11)"
            >
              <AlertCircle className="w-3.5 h-3.5 text-slate-950" />
              <span>ERR_CONNECTION_RESET</span>
            </button>
          )}

          {/* Tombol Buka di Tab Baru + Auto Fullscreen F11 */}
          {(streamUrl?.includes('detik') || streamUrl?.includes('vidio')) && (
            <button
              onClick={handleOpenTabWithFullscreen}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/90 hover:bg-blue-500 text-white backdrop-blur-md transition-all border border-blue-400/40 text-xs font-bold shadow-lg shadow-blue-600/30 hover:scale-105"
              title="Buka Langsung di Tab Baru & Otomatis Layar Penuh (F11)"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Buka di Tab Baru</span>
            </button>
          )}

          {isEmbed && onNextServer && (
            <button
              onClick={onNextServer}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white backdrop-blur-md transition-all border border-emerald-400/40 text-xs font-bold shadow-lg shadow-emerald-600/30 hover:scale-105"
              title="Beralih ke Server Cadangan (HLS Direct Feed)"
            >
              <Server className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Server HLS</span>
            </button>
          )}

          <button
            onClick={() => loadStream(streamUrl)}
            className="p-2 rounded-xl bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-all border border-white/10"
            title="Sinkronkan Siaran"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/70 hover:bg-black/90 text-white backdrop-blur-md transition-all border border-white/15 text-xs font-bold hover:scale-105"
            title="Layar Penuh (Mode Fullscreen - Tekan F atau Klik Ganda)"
          >
            {isFullscreen ? <Minimize className="w-4 h-4 text-emerald-400" /> : <Maximize className="w-4 h-4 text-emerald-400" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Keluar' : 'Fullscreen'}</span>
          </button>
        </div>
      </div>

      {/* Bottom Overlay Controls (Khusus Native HLS Player) */}
      {!isEmbed && (
        <div className={`absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-3.5 sm:p-4 z-20 transition-all duration-300 ${
          controlsVisible ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-2'
        }`}>
          <div className="flex items-center justify-between gap-3 text-white">
            
            {/* Left: Play/Pause, Volume */}
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-14 sm:w-20 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              <span className="hidden md:inline text-xs font-semibold text-slate-300">
                {currentSource?.name}
              </span>
            </div>

            {/* Right: Quality, Fullscreen */}
            <div className="flex items-center gap-2">
              {qualities.length > 0 && (
                <div className="relative">
                  <button
                    onClick={() => setShowQualityMenu(!showQualityMenu)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-md transition-all"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>{currentQuality === -1 ? 'Auto' : `${qualities[currentQuality]?.height}p`}</span>
                  </button>

                  {showQualityMenu && (
                    <div className="absolute right-0 bottom-full mb-2 w-32 bg-[#121826] border border-slate-700 rounded-xl shadow-xl overflow-hidden py-1 z-30">
                      <button
                        onClick={() => changeQuality(-1)}
                        className={`w-full text-left px-3 py-1.5 text-xs font-semibold transition-all ${currentQuality === -1 ? 'bg-emerald-500 text-white' : 'text-slate-200 hover:bg-slate-800'}`}
                      >
                        Auto
                      </button>
                      {qualities.map((q) => (
                        <button
                          key={q.id}
                          onClick={() => changeQuality(q.id)}
                          className={`w-full text-left px-3 py-1.5 text-xs font-semibold transition-all ${currentQuality === q.id ? 'bg-emerald-500 text-white' : 'text-slate-200 hover:bg-slate-800'}`}
                        >
                          {q.height}p ({q.bitrate}k)
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-xl bg-white/15 hover:bg-white/30 text-white backdrop-blur-md transition-all"
                title={isFullscreen ? 'Keluar Layar Penuh' : 'Mode Layar Penuh (Fullscreen)'}
              >
                {isFullscreen ? <Minimize className="w-4 h-4 text-emerald-400" /> : <Maximize className="w-4 h-4 text-emerald-400" />}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
