const channelsStore = require('../data/channelsStore');

// Mengambil semua channel TV dengan filter kategori & pencarian
exports.getAllChannels = (req, res) => {
  try {
    const { category, search } = req.query;
    const channels = channelsStore.getChannels();

    let result = [...channels];

    if (category && category !== 'Semua') {
      result = result.filter(ch => ch.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(ch =>
        ch.name.toLowerCase().includes(q) ||
        (ch.code && ch.code.toLowerCase().includes(q)) ||
        (ch.group && ch.group.toLowerCase().includes(q)) ||
        (ch.description && ch.description.toLowerCase().includes(q))
      );
    }

    res.json({
      success: true,
      total: result.length,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal mengambil data channel TV',
      error: error.message
    });
  }
};

// Mengambil satu channel TV berdasarkan ID
exports.getChannelById = (req, res) => {
  try {
    const { id } = req.params;
    const channel = channelsStore.getChannelById(id);

    if (!channel) {
      return res.status(404).json({
        success: false,
        message: 'Channel TV tidak ditemukan'
      });
    }

    res.json({
      success: true,
      data: channel
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal mengambil detail channel',
      error: error.message
    });
  }
};

// Mengambil daftar kategori channel yang tersedia
exports.getCategories = (req, res) => {
  try {
    const channels = channelsStore.getChannels();
    const categories = ['Semua', 'Nasional', 'Bola', 'Channel Luar', 'Anime', 'Berita', 'Hiburan'];
    const counts = {
      'Semua': channels.length,
      'Bola': channels.filter(c => c.isAntiAcakBola || c.category === 'Bola').length,
      'Nasional': channels.filter(c => c.category === 'Nasional').length,
      'Channel Luar': channels.filter(c => c.category === 'Channel Luar').length,
      'Anime': channels.filter(c => c.category === 'Anime').length,
      'Berita': channels.filter(c => c.category === 'Berita').length,
      'Hiburan': channels.filter(c => c.category === 'Hiburan').length
    };

    res.json({
      success: true,
      data: categories.map(cat => ({
        name: cat,
        count: counts[cat] || 0
      }))
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal mengambil kategori',
      error: error.message
    });
  }
};
