// MTV Streaming - Root Entry Point for cPanel Node.js App
// Automatically boots backend server if Application Root is set to repository root
const path = require('path');
const fs = require('fs');

if (fs.existsSync(path.join(__dirname, 'backend', 'server.js'))) {
  require('./backend/server.js');
} else if (fs.existsSync(path.join(__dirname, 'src', 'app.js'))) {
  require('./src/app.js');
} else {
  console.log('Starting MTV server...');
  require('./backend/src/server.js');
}
