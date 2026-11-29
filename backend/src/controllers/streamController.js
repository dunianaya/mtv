const https = require('https');
const http = require('http');
const { URL } = require('url');

// Helper untuk menentukan header spoofing sesuai target stream
function getUpstreamHeaders(targetUrl) {
  const headers = {
    'Accept': '*/*',
    'Accept-Language': 'id,en-US;q=0.9,en;q=0.8',
    'Connection': 'keep-alive'
  };

  const lower = targetUrl.toLowerCase();

  if (lower.includes('dens.tv')) {
    headers['Referer'] = 'https://www.dens.tv/';
    headers['Origin'] = 'https://www.dens.tv';
    headers['User-Agent'] = 'DENSGO/3.00.00 (Linux;Android 15.0.0;) ExoPlayerLib/2.19.1';
  } else if (lower.includes('skygo.mn')) {
    headers['Referer'] = 'https://skygo.mn/';
    headers['Origin'] = 'https://skygo.mn';
    headers['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
  } else if (lower.includes('rctiplus') || lower.includes('proxy-v.rctiplus.id')) {
    headers['Referer'] = 'https://www.rctiplus.com/';
    headers['Origin'] = 'https://www.rctiplus.com';
    headers['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
  } else if (lower.includes('detik') || lower.includes('cnbcindonesia') || lower.includes('cnnindonesia')) {
    headers['Referer'] = 'https://www.detik.com/';
    headers['Origin'] = 'https://www.detik.com';
    headers['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
  } else if (lower.includes('medcom.id')) {
    headers['Referer'] = 'https://www.medcom.id/';
    headers['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
  } else {
    headers['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
  }

  return headers;
}

// Proxy Endpoint Utama (M3U8 rewrite & TS chunk streaming)
exports.proxyStream = async (req, res) => {
  const targetUrl = req.query.url;

  if (!targetUrl) {
    return res.status(400).send('URL query parameter wajib diisi');
  }

  // Set standard CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const parsedTarget = new URL(targetUrl);
    const headers = getUpstreamHeaders(targetUrl);

    // Gunakan fetch bawaan Node 18+
    const upstreamRes = await fetch(targetUrl, {
      method: 'GET',
      headers,
      redirect: 'follow'
    });

    if (!upstreamRes.ok) {
      return res.status(upstreamRes.status).send(`Upstream Error: ${upstreamRes.statusText}`);
    }

    const contentType = upstreamRes.headers.get('content-type') || '';
    const isM3U8 = targetUrl.toLowerCase().includes('.m3u8') ||
                   contentType.toLowerCase().includes('mpegurl') ||
                   contentType.toLowerCase().includes('application/x-mpegurl');

    if (isM3U8) {
      // Manifest M3U8: Lakukan URL rewrite untuk chunk .ts / sub-m3u8
      // Gunakan upstreamRes.url (URL final setelah redirect) untuk resolusi path relatif
      const baseUrl = upstreamRes.url || targetUrl;
      const apiPrefix = req.originalUrl && req.originalUrl.startsWith('/mtv') ? '/mtv' : '';
      const text = await upstreamRes.text();
      const lines = text.split('\n');
      const rewrittenLines = [];

      for (let line of lines) {
        const trimmed = line.trim();
        if (!trimmed) {
          rewrittenLines.push(line);
          continue;
        }

        if (trimmed.startsWith('#')) {
          // Tangani tag yang membawa URI, misalnya #EXT-X-KEY:METHOD=...,URI="..."
          if (trimmed.includes('URI="')) {
            const modifiedTag = trimmed.replace(/URI="([^"]+)"/, (match, uri) => {
              try {
                const absUri = new URL(uri, baseUrl).toString();
                const proxyUri = `${apiPrefix}/api/stream/proxy?url=${encodeURIComponent(absUri)}`;
                return `URI="${proxyUri}"`;
              } catch (e) {
                return match;
              }
            });
            rewrittenLines.push(modifiedTag);
          } else {
            rewrittenLines.push(line);
          }
        } else {
          // Line ini adalah URI stream / segment (.ts atau child .m3u8)
          try {
            const absUri = new URL(trimmed, baseUrl).toString();
            const proxyUri = `${apiPrefix}/api/stream/proxy?url=${encodeURIComponent(absUri)}`;
            rewrittenLines.push(proxyUri);
          } catch (e) {
            rewrittenLines.push(line);
          }
        }
      }

      res.setHeader('Content-Type', 'application/vnd.apple.mpegurl');
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      return res.send(rewrittenLines.join('\n'));
    } else {
      // Binary TS chunk atau media stream segment: Teruskan langsung
      if (contentType) {
        res.setHeader('Content-Type', contentType);
      }
      const contentLength = upstreamRes.headers.get('content-length');
      if (contentLength) {
        res.setHeader('Content-Length', contentLength);
      }

      // Pipe Web Stream body ke Express Response
      const reader = upstreamRes.body.getReader();
      const pump = async () => {
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            res.write(value);
          }
          res.end();
        } catch (pipeErr) {
          res.end();
        }
      };
      await pump();
    }
  } catch (error) {
    console.error('[STREAM PROXY ERROR]', error.message);
    if (!res.headersSent) {
      res.status(502).json({
        success: false,
        message: 'Gagal mengambil stream dari sumber asli',
        error: error.message
      });
    }
  }
};

// Endpoint untuk cek status & latensi stream
exports.pingStream = async (req, res) => {
  const { url } = req.query;
  if (!url) {
    return res.status(400).json({ success: false, message: 'URL required' });
  }

  const startTime = Date.now();
  try {
    const headers = getUpstreamHeaders(url);
    const response = await fetch(url, {
      method: 'HEAD',
      headers,
      signal: AbortSignal.timeout(4000)
    });

    const latency = Date.now() - startTime;
    res.json({
      success: true,
      online: response.ok,
      status: response.status,
      latencyMs: latency
    });
  } catch (err) {
    res.json({
      success: false,
      online: false,
      error: err.message,
      latencyMs: Date.now() - startTime
    });
  }
};

// Reverse Proxy khusus untuk player 20.detik.com agar terbebas dari proteksi iframe anti-hotlink
exports.detikEmbed = async (req, res) => {
  const channel = req.query.channel === 'transtv' ? 'transtv' : 'trans7';
  const targetUrl = `https://20.detik.com/watch/livestreaming-${channel}?smartautoplay=true`;

  try {
    const upstreamRes = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://20.detik.com/',
        'Origin': 'https://20.detik.com',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      },
      signal: AbortSignal.timeout(6000)
    });

    let html = await upstreamRes.text();

    // Injeksi spoof top-level window agar script detik menganggap in_iframe: false
    const spoofHeader = `
      <script>
        try {
          Object.defineProperty(window, 'top', { get: () => window.self });
          Object.defineProperty(window, 'parent', { get: () => window.self });
          window.in_iframe = false;
        } catch(e) {}
      </script>
      <base href="https://20.detik.com/">
    `;

    if (html.includes('<head>')) {
      html = html.replace('<head>', '<head>' + spoofHeader);
    } else if (html.includes('<head ')) {
      html = html.replace(/<head[^>]*>/, '$&' + spoofHeader);
    } else {
      html = spoofHeader + html;
    }

    res.removeHeader('X-Frame-Options');
    res.removeHeader('Content-Security-Policy');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(html);
  } catch (err) {
    res.redirect(targetUrl);
  }
};
