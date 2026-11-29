const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const channelRoutes = require('./routes/channelRoutes');
const streamRoutes = require('./routes/streamRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['*']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Router (mendukung akses root /api maupun subpath /mtv/api)
const apiRouter = express.Router();

// Health check endpoint
apiRouter.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    appName: 'MTV - Modern TV Streaming API Server',
    description: 'Streaming TV Indonesia Simpel & Canggih',
    timestamp: new Date().toISOString()
  });
});

// API Routes
apiRouter.use('/channels', channelRoutes);
apiRouter.use('/stream', streamRoutes);
apiRouter.use('/admin', adminRoutes);

app.use('/api', apiRouter);
app.use('/mtv/api', apiRouter);

// Pastikan /mtv (tanpa trailing slash) diarahkan ke /mtv/ agar relative assets './' tepat
app.use('/mtv', (req, res, next) => {
  const [pathname, search] = req.originalUrl.split('?');
  if (pathname === '/mtv') {
    return res.redirect(301, `/mtv/${search ? `?${search}` : ''}`);
  }
  next();
});

// Static frontend build (saat hasil build ada di folder public/)
const publicPath = path.join(__dirname, '../public');
if (fs.existsSync(publicPath)) {
  app.use('/mtv', express.static(publicPath));
  app.use(express.static(publicPath));

  // Semua route SPA diarahkan ke index.html
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/mtv/api')) {
      return next();
    }
    res.sendFile(path.join(publicPath, 'index.html'));
  });
} else {
  // Fallback root endpoint jika public/ belum ada
  app.get('/', (req, res) => {
    res.json({
      status: 'online',
      appName: 'MTV - Modern TV Streaming Server',
      message: 'Backend aktif. Buka frontend di http://localhost:5173 atau jalankan build frontend.'
    });
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('[MTV SERVER ERROR]', err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

module.exports = app;
