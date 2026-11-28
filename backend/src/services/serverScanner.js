const { URL } = require('url');
const channelsStore = require('../data/channelsStore');

// Sumber registry playlist M3U publik yang rutin diperbarui komunitas
const UPSTREAM_PLAYLIST_URLS = [
  'https://raw.githubusercontent.com/dhasap/dhanytv/main/dhanytv-ott.m3u',
  'https://raw.githubusercontent.com/iptv-org/iptv/master/streams/id.m3u'
];

// Mapping pola pencarian channel ke keyword playlist
const CHANNEL_SEARCH_PATTERNS = {
  sctv: ['sctv'],
  indosiar: ['indosiar'],
  rcti: ['rcti'],
  mnctv: ['mnctv', 'mnc tv'],
  gtv: ['gtv', 'global tv'],
  inews: ['inews', 'i-news'],
  transtv: ['transtv', 'trans tv'],
  trans7: ['trans7', 'trans 7'],
  antv: ['antv'],
  tvone: ['tvone', 'tv one'],
  metrotv: ['metrotv', 'metro tv'],
  'kompas-tv': ['kompas', 'kompastv'],
  moji: ['moji', 'ochanneltv', 'o channel'],
  'tvri-nasional': ['tvri nasional', 'tvri'],
  'tvri-world': ['tvri world'],
  'cnn-indonesia': ['cnn indonesia', 'cnn tv'],
  'cnbc-indonesia': ['cnbc indonesia', 'cnbc tv'],
  rtv: ['rtv', 'rajawali tv'],
  btv: ['btv', 'beritasatu', 'berita satu'],
  'garuda-tv': ['garuda tv'],
  'nusantara-tv': ['nusantara tv', 'ntv'],
  wedosports: ['wedosports', 'wedo sports'],
  motorvision: ['motorvision'],
  'channel-jowo': ['channel jowo', 'jowo'],
  'wedotv-movies': ['wedotv movies', 'wedo movies'],
  'daai-tv': ['daai tv'],
  'cartoon-network': ['cartoon network', 'cartoon', 'cn'],
  'disney-channel': ['disney channel', 'disney'],
  'disney-junior': ['disney junior', 'disney jr'],
  'hbo-hits': ['hbo', 'hbo hits', 'hbo 2', 'hbo 3', 'hbo plus'],
  'discovery-channel': ['discovery channel', 'discovery'],
  'nickelodeon': ['nickelodeon', 'nick'],
  'natgeo': ['national geographic', 'nat geo', 'natgeo'],
  'animax': ['animax'],
  'warner-tv': ['warner tv', 'warner channel', 'warner'],
  'dw-english': ['dw english', 'deutsche welle', 'dw']
};

// Helper header spoofing
function getHeadersForUrl(streamUrl) {
  const headers = {
    'Accept': '*/*',
    'Connection': 'keep-alive'
  };
  const lower = streamUrl.toLowerCase();
  if (lower.includes('dens.tv')) {
    headers['Referer'] = 'https://www.dens.tv/';
    headers['Origin'] = 'https://www.dens.tv';
    headers['User-Agent'] = 'DENSGO/3.00.00 (Linux;Android 15.0.0;) ExoPlayerLib/2.19.1';
  } else if (lower.includes('rctiplus')) {
    headers['Referer'] = 'https://www.rctiplus.com/';
    headers['Origin'] = 'https://www.rctiplus.com';
    headers['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
  } else if (lower.includes('detik') || lower.includes('cnbc') || lower.includes('cnn')) {
    headers['Referer'] = 'https://www.detik.com/';
    headers['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
  } else {
    headers['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
  }
  return headers;
}

// Uji apakah URL stream aktif dan mengembalikan response 200 HLS
async function testStreamHealth(streamUrl, timeoutMs = 4000) {
  const start = Date.now();
  try {
    const headers = getHeadersForUrl(streamUrl);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    const res = await fetch(streamUrl, {
      method: 'GET',
      headers,
      signal: controller.signal
    });
    clearTimeout(timer);

    const latency = Date.now() - start;
    if (res.ok) {
      const text = await res.text();
      // Validasi konten format HLS (.m3u8)
      const isValidHls = text.includes('#EXTM3U') || text.includes('#EXTINF') || streamUrl.includes('.m3u8');
      return {
        online: isValidHls,
        status: res.status,
        latencyMs: latency,
        isValidHls
      };
    }
    return { online: false, status: res.status, latencyMs: latency, error: `HTTP ${res.status}` };
  } catch (err) {
    return { online: false, status: 0, latencyMs: Date.now() - start, error: err.message };
  }
}

// Unduh dan parse playlist M3U dari upstream
async function fetchAndParsePlaylist(playlistUrl) {
  const items = [];
  try {
    const res = await fetch(playlistUrl, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return items;

    const text = await res.text();
    const lines = text.split('\n');
    let currentName = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.startsWith('#EXTINF')) {
        const parts = line.split(',');
        currentName = parts[parts.length - 1].trim();
      } else if (line.startsWith('http://') || line.startsWith('https://')) {
        if (currentName) {
          items.push({
            name: currentName,
            url: line
          });
        }
      }
    }
  } catch (err) {
    console.warn(`[SCANNER WARNING] Gagal mengunduh ${playlistUrl}:`, err.message);
  }
  return items;
}

// Scan server baru untuk satu channel tertentu
async function scanNewServersForChannel(channelId) {
  const channel = channelsStore.getChannelById(channelId);
  if (!channel) return { success: false, message: 'Channel tidak ditemukan' };

  const keywords = CHANNEL_SEARCH_PATTERNS[channelId] || [channel.name.toLowerCase()];
  const existingUrls = (channel.sources || []).map(s => s.url.toLowerCase());

  console.log(`[SCANNER] Mencari kandidat server baru untuk: ${channel.name}...`);

  // Ambil streams dari upstream playlist
  const candidatePool = [];

  for (const playlistUrl of UPSTREAM_PLAYLIST_URLS) {
    const parsed = await fetchAndParsePlaylist(playlistUrl);
    for (const item of parsed) {
      const lowerName = item.name.toLowerCase();
      const isMatch = keywords.some(k => lowerName.includes(k));
      if (isMatch) {
        candidatePool.push({
          sourceName: item.name,
          url: item.url
        });
      }
    }
  }

  // Tambahkan probe kandidat DensTV port scans
  if (channelId === 'sctv') {
    candidatePool.push({ sourceName: 'DensTV Live SCTV', url: 'https://op-flashcon-digdayahd-1.dens.tv/h/h217/01.m3u8' });
  } else if (channelId === 'indosiar') {
    candidatePool.push({ sourceName: 'DensTV Live Indosiar', url: 'https://op-flashcon-digdayahd-1.dens.tv/h/h207/01.m3u8' });
  } else if (channelId === 'moji') {
    candidatePool.push({ sourceName: 'DensTV Live MOJI', url: 'https://op-flashcon-digdayahd-1.dens.tv/h/h210/01.m3u8' });
  } else if (channelId === 'antv') {
    candidatePool.push({ sourceName: 'DensTV Live ANTV', url: 'https://op-flashcon-digdayahd-1.dens.tv/h/h235/01.m3u8' });
  } else if (channelId === 'metrotv') {
    candidatePool.push({ sourceName: 'Medcom Edge MetroTV', url: 'https://edge.medcom.id/live-edge/smil:metro.smil/playlist.m3u8' });
  } else if (channelId === 'tvri-nasional') {
    candidatePool.push({ sourceName: 'TVRI Official Balancer', url: 'https://ott-balancer.tvri.go.id/live/eds/Nasional/hls/Nasional.m3u8' });
  }

  // Deduplikasi kandidat
  const uniqueCandidates = [];
  const seenUrls = new Set();
  for (const c of candidatePool) {
    if (!seenUrls.has(c.url)) {
      seenUrls.add(c.url);
      uniqueCandidates.push(c);
    }
  }

  console.log(`[SCANNER] Menguji ${uniqueCandidates.length} kandidat server untuk ${channel.name}...`);

  // Uji kandidat secara paralel
  const testedResults = await Promise.all(
    uniqueCandidates.map(async (item) => {
      const health = await testStreamHealth(item.url, 3500);
      const isAlreadyInUse = existingUrls.some(u => u === item.url.toLowerCase() || u.includes(encodeURIComponent(item.url)));

      return {
        url: item.url,
        name: item.sourceName,
        online: health.online,
        latencyMs: health.latencyMs,
        isAlreadyInUse,
        quality: health.online ? 'Auto' : 'Unknown',
        isProxyRequired: item.url.toLowerCase().includes('dens.tv') || item.url.toLowerCase().includes('rctiplus')
      };
    })
  );

  // Filter hanya kandidat yang online dan urutkan berdasarkan latensi terendah
  const workingNewServers = testedResults
    .filter(r => r.online && !r.isAlreadyInUse)
    .sort((a, b) => a.latencyMs - b.latencyMs);

  return {
    success: true,
    channelId,
    channelName: channel.name,
    totalScanned: testedResults.length,
    foundWorking: workingNewServers.length,
    newServers: workingNewServers,
    allTested: testedResults
  };
}

// Uji kesehatan semua server aktif yang tersimpan di database
async function healthCheckAllChannels() {
  const channels = channelsStore.getChannels();
  const report = [];

  for (const ch of channels) {
    const sourcesHealth = await Promise.all(
      (ch.sources || []).map(async (src) => {
        let testUrl = src.url;
        // Jika URL adalah proxy internal, ekstrak target asli
        if (testUrl.startsWith('/api/stream/proxy?url=')) {
          testUrl = decodeURIComponent(testUrl.replace('/api/stream/proxy?url=', ''));
        }
        const health = await testStreamHealth(testUrl, 3000);
        return {
          id: src.id,
          name: src.name,
          url: src.url,
          online: health.online,
          latencyMs: health.latencyMs,
          status: health.status,
          error: health.error
        };
      })
    );

    report.push({
      channelId: ch.id,
      channelName: ch.name,
      sources: sourcesHealth,
      hasOnlineServer: sourcesHealth.some(s => s.online)
    });
  }

  return report;
}

// Auto-scan menyeluruh dan otomatis menambahkan server cadangan yang aktif
async function autoUpdateAllChannelServers() {
  console.log('\n======================================================');
  console.log('🤖 CRON JOB AUTO-SCAN SERVER MTV BERJALAN');
  console.log('======================================================');

  const channels = channelsStore.getChannels();
  let totalNewAdded = 0;

  for (const ch of channels) {
    try {
      // Periksa apakah server saat ini offline atau sedikit
      const res = await scanNewServersForChannel(ch.id);
      if (res.success && res.newServers.length > 0) {
        // Ambil server baru terbaik (maksimal 2)
        const bestNew = res.newServers.slice(0, 2);
        for (const srv of bestNew) {
          channelsStore.addServerToChannel(ch.id, {
            name: `Server Auto (${srv.latencyMs}ms)`,
            url: srv.url,
            quality: 'HD Auto',
            isProxyRequired: srv.isProxyRequired
          });
          totalNewAdded++;
          console.log(`[AUTO-SCAN] Berhasil menambahkan server baru ke ${ch.name}: ${srv.url}`);
        }
      }
    } catch (err) {
      console.error(`[AUTO-SCAN ERROR] Gagal scan ${ch.name}:`, err.message);
    }
  }

  console.log(`✅ Selesai: ${totalNewAdded} server baru berhasil ditambahkan.`);
  return {
    timestamp: new Date().toISOString(),
    totalNewAdded
  };
}

module.exports = {
  scanNewServersForChannel,
  healthCheckAllChannels,
  autoUpdateAllChannelServers,
  testStreamHealth
};
