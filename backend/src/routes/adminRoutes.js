const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authMiddleware } = require('../middlewares/authMiddleware');

// Public Admin Login Route
router.post('/login', adminController.login);

// Protected Admin Routes (Wajib Auth Token / Password)
router.use(authMiddleware);

// Channel & Server CRUD
router.get('/channels', adminController.getAllChannels);
router.post('/channels/:id/servers', adminController.addServer);
router.put('/channels/:id/servers/:serverId', adminController.updateServer);
router.delete('/channels/:id/servers/:serverId', adminController.deleteServer);

// Auto-Scan & Auto-Discovery (support with or without :channelId)
router.get('/scan/:channelId?', adminController.scanNewServers);
router.post('/apply-server', adminController.applyDiscoveredServer);
router.get('/health-check', adminController.healthCheckAll);

// Cron Job Controller
router.get('/cron/status', adminController.getCronStatus);
router.post('/cron/trigger', adminController.triggerCron);

module.exports = router;
