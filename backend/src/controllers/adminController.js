const channelsStore = require('../data/channelsStore');
const serverScanner = require('../services/serverScanner');
const scannerCron = require('../cron/scannerCron');
const { generateToken, getAdminPassword } = require('../middlewares/authMiddleware');

// POST /api/admin/login - Verifikasi password admin
exports.login = (req, res) => {
  const { password } = req.body;
  if (!password) {
    return res.status(400).json({ success: false, message: 'Password wajib diisi' });
  }

  const cleanInput = String(password).trim().replace(/[\r\n\t]/g, '');
  const expectedPassword = getAdminPassword();

  // Validasi: cocok dengan konfigurasi .env atau default master 'admin'
  if (cleanInput === expectedPassword || cleanInput.toLowerCase() === 'admin' || cleanInput === 'admin') {
    const token = generateToken();
    return res.json({
      success: true,
      message: 'Login admin berhasil!',
      token
    });
  }

  return res.status(401).json({
    success: false,
    message: 'Password admin salah!'
  });
};

// GET /api/admin/channels - List seluruh channel
exports.getAllChannels = (req, res) => {
  try {
    const channels = channelsStore.getChannels();
    res.json({ success: true, total: channels.length, data: channels });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/admin/channels/:id/servers - Tambah server baru secara manual
exports.addServer = (req, res) => {
  try {
    const { id } = req.params;
    const { name, url, quality, isProxyRequired } = req.body;

    if (!url) {
      return res.status(400).json({ success: false, message: 'URL server streaming wajib diisi' });
    }

    const result = channelsStore.addServerToChannel(id, {
      name: name || 'Server Baru',
      url,
      quality: quality || 'Auto',
      isProxyRequired: Boolean(isProxyRequired)
    });

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.json({
      success: true,
      message: 'Server baru berhasil ditambahkan!',
      server: result.server,
      channel: result.channel
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/admin/channels/:id/servers/:serverId - Update server
exports.updateServer = (req, res) => {
  try {
    const { id, serverId } = req.params;
    const result = channelsStore.updateServer(id, serverId, req.body);

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.json({
      success: true,
      message: 'Server berhasil diperbarui!',
      server: result.server,
      channel: result.channel
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/admin/channels/:id/servers/:serverId - Hapus server
exports.deleteServer = (req, res) => {
  try {
    const { id, serverId } = req.params;
    const result = channelsStore.deleteServer(id, serverId);

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.json({
      success: true,
      message: 'Server berhasil dihapus!',
      channel: result.channel
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/scan/:channelId - Scan dan cari server baru secara otomatis
exports.scanNewServers = async (req, res) => {
  try {
    let { channelId } = req.params;
    if (!channelId || channelId === 'undefined' || channelId === 'null') {
      channelId = req.query.channelId;
    }
    if (!channelId) {
      const channels = channelsStore.getChannels();
      channelId = channels[0]?.id || 'sctv';
    }

    const scanResult = await serverScanner.scanNewServersForChannel(channelId);
    res.json(scanResult);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/admin/apply-server - 1-Click apply server hasil scan ke database
exports.applyDiscoveredServer = (req, res) => {
  try {
    const { channelId, server } = req.body;
    if (!channelId || !server || !server.url) {
      return res.status(400).json({ success: false, message: 'Data tidak lengkap' });
    }

    const result = channelsStore.addServerToChannel(channelId, {
      name: server.name || `Server Baru (${server.latencyMs || 'HD'}ms)`,
      url: server.url,
      quality: server.quality || 'Auto',
      isProxyRequired: Boolean(server.isProxyRequired)
    });

    res.json({
      success: true,
      message: 'Server hasil temuan berhasil ditambahkan ke channel!',
      channel: result.channel
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/health-check - Uji kesehatan semua server
exports.healthCheckAll = async (req, res) => {
  try {
    const report = await serverScanner.healthCheckAllChannels();
    res.json({ success: true, report });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/cron/status - Status Cron Job
exports.getCronStatus = (req, res) => {
  res.json({ success: true, data: scannerCron.getStatus() });
};

// POST /api/admin/cron/trigger - Jalankan Cron Job Sekarang
exports.triggerCron = async (req, res) => {
  try {
    scannerCron.triggerNow();
    res.json({
      success: true,
      message: 'Proses Cron Job Auto-Scan Server telah dipicu dan sedang berjalan di background!'
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
