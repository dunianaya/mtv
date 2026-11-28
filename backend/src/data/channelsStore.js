const fs = require('fs');
const path = require('path');
const initialChannels = require('./channels');

const JSON_FILE_PATH = path.join(__dirname, 'channels.json');

// Pastikan channels.json ada, dan sinkronkan channel baru
function initStore() {
  try {
    if (!fs.existsSync(JSON_FILE_PATH)) {
      fs.writeFileSync(JSON_FILE_PATH, JSON.stringify(initialChannels, null, 2), 'utf-8');
      console.log('✅ channels.json berhasil diinisialisasi.');
    } else {
      // Sinkronkan channel baru jika belum ada di channels.json
      const existing = JSON.parse(fs.readFileSync(JSON_FILE_PATH, 'utf-8'));
      const existingIds = new Set(existing.map(c => c.id));
      let updated = false;

      for (const ch of initialChannels) {
        if (!existingIds.has(ch.id)) {
          existing.push(ch);
          updated = true;
        }
      }

      if (updated) {
        fs.writeFileSync(JSON_FILE_PATH, JSON.stringify(existing, null, 2), 'utf-8');
        console.log('✅ channels.json diperbarui dengan saluran baru.');
      }
    }
  } catch (err) {
    console.error('Gagal menginisialisasi channels.json:', err.message);
  }
}

initStore();

function getChannels() {
  try {
    if (fs.existsSync(JSON_FILE_PATH)) {
      const data = fs.readFileSync(JSON_FILE_PATH, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error membaca channels.json:', err.message);
  }
  return initialChannels;
}

function saveChannels(channels) {
  try {
    fs.writeFileSync(JSON_FILE_PATH, JSON.stringify(channels, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Gagal menyimpan channels.json:', err.message);
    return false;
  }
}

function getChannelById(id) {
  const list = getChannels();
  return list.find(c => c.id === id);
}

function addServerToChannel(channelId, serverData) {
  const list = getChannels();
  const channel = list.find(c => c.id === channelId);
  if (!channel) return { success: false, message: 'Channel tidak ditemukan' };

  if (!channel.sources) channel.sources = [];

  const newServer = {
    id: serverData.id || `${channelId}-srv-${Date.now()}`,
    name: serverData.name || `Server ${channel.sources.length + 1}`,
    url: serverData.url,
    quality: serverData.quality || 'Auto',
    isProxyRequired: Boolean(serverData.isProxyRequired),
    addedAt: new Date().toISOString()
  };

  channel.sources.push(newServer);
  saveChannels(list);
  return { success: true, channel, server: newServer };
}

function updateServer(channelId, serverId, serverData) {
  const list = getChannels();
  const channel = list.find(c => c.id === channelId);
  if (!channel) return { success: false, message: 'Channel tidak ditemukan' };

  const srvIndex = channel.sources.findIndex(s => s.id === serverId);
  if (srvIndex === -1) return { success: false, message: 'Server tidak ditemukan' };

  channel.sources[srvIndex] = {
    ...channel.sources[srvIndex],
    ...serverData,
    updatedAt: new Date().toISOString()
  };

  saveChannels(list);
  return { success: true, channel, server: channel.sources[srvIndex] };
}

function deleteServer(channelId, serverId) {
  const list = getChannels();
  const channel = list.find(c => c.id === channelId);
  if (!channel) return { success: false, message: 'Channel tidak ditemukan' };

  channel.sources = channel.sources.filter(s => s.id !== serverId);
  saveChannels(list);
  return { success: true, channel };
}

module.exports = {
  getChannels,
  getChannelById,
  saveChannels,
  addServerToChannel,
  updateServer,
  deleteServer
};
