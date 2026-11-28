const { autoUpdateAllChannelServers } = require('../services/serverScanner');

let isRunning = false;
let lastRunInfo = {
  lastRun: null,
  status: 'idle',
  totalAdded: 0,
  error: null
};

// Interval default: 6 jam (dapat dikonfigurasi via CRON_INTERVAL_HOURS di .env)
const intervalHours = parseFloat(process.env.CRON_INTERVAL_HOURS) || 6;
const intervalMs = intervalHours * 60 * 60 * 1000;

let timerId = null;

async function executeScanJob() {
  if (isRunning) {
    console.log('[CRON] Pekerjaan scan sebelumnya masih berjalan, dilewati.');
    return;
  }

  isRunning = true;
  lastRunInfo.status = 'running';
  console.log(`[CRON] Memulai Auto-Scan Server TV (${new Date().toLocaleString('id-ID')})...`);

  try {
    const result = await autoUpdateAllChannelServers();
    lastRunInfo = {
      lastRun: new Date().toISOString(),
      status: 'success',
      totalAdded: result.totalNewAdded,
      error: null
    };
  } catch (err) {
    console.error('[CRON ERROR]', err.message);
    lastRunInfo = {
      lastRun: new Date().toISOString(),
      status: 'error',
      totalAdded: 0,
      error: err.message
    };
  } finally {
    isRunning = false;
  }
}

function startCron() {
  console.log(`⏱️ Cron Job Auto-Scan Server diaktifkan (Interval: Setiap ${intervalHours} Jam)`);
  
  // Jalankan timer berulang
  if (timerId) clearInterval(timerId);
  timerId = setInterval(executeScanJob, intervalMs);

  // Jangan auto-run instan saat boot agar startup cepat, tapi sediakan triggerNow
}

function stopCron() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
    console.log('⏹️ Cron Job Auto-Scan dihentikan.');
  }
}

function triggerNow() {
  return executeScanJob();
}

function getStatus() {
  return {
    ...lastRunInfo,
    isRunning,
    intervalHours,
    nextRunEstimate: lastRunInfo.lastRun
      ? new Date(new Date(lastRunInfo.lastRun).getTime() + intervalMs).toISOString()
      : null
  };
}

module.exports = {
  startCron,
  stopCron,
  triggerNow,
  getStatus
};
