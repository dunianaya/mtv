require('dotenv').config();
const http = require('http');
const app = require('./src/app');
const scannerCron = require('./src/cron/scannerCron');

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`📺 MTV - MODERN INDONESIAN TV STREAMING BACKEND`);
  console.log(`🌐 Server aktif di: http://localhost:${PORT}`);
  console.log(`📡 Streaming Proxy Engine & Admin API Aktif!`);
  console.log(`======================================================\n`);

  // Start Cron Job Auto-Scan Server
  scannerCron.startCron();
});
