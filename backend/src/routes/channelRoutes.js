const express = require('express');
const router = express.Router();
const channelController = require('../controllers/channelController');

// GET /api/channels - List channel dengan filter category & search
router.get('/', channelController.getAllChannels);

// GET /api/channels/categories - List kategori channel
router.get('/categories', channelController.getCategories);

// GET /api/channels/:id - Detail spesifik satu channel
router.get('/:id', channelController.getChannelById);

module.exports = router;
