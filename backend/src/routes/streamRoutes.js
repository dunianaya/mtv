const express = require('express');
const router = express.Router();
const streamController = require('../controllers/streamController');

// GET /api/stream/proxy?url=... - Proxy stream anti-CORS & URL rewriter
router.get('/proxy', streamController.proxyStream);

// GET /api/stream/ping?url=... - Cek status ketersediaan dan latensi stream
router.get('/ping', streamController.pingStream);

// GET /api/stream/detik-embed?channel=trans7|transtv - Reverse proxy detik player anti-iframe block
router.get('/detik-embed', streamController.detikEmbed);

module.exports = router;
