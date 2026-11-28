require('dotenv').config();
const ftp = require('basic-ftp');
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');

async function deploy() {
  console.log('\n======================================================');
  console.log('🚀 MTV AUTO-DEPLOY KE CPANEL & HOSTING');
  console.log('======================================================\n');

  const host = process.env.FTP_HOST || 'dunianaya.com';
  const user = process.env.FTP_USER || 'adminrt@rt.dunianaya.com';
  const password = process.env.FTP_PASS || process.env.FTP_PASSWORD;
  const remoteDir = process.env.FTP_REMOTE_DIR || '/mtv';

  if (!password) {
    console.error('❌ ERROR: Password FTP belum diset di file backend/.env!');
    console.error('👉 Tambahkan baris berikut di backend/.env:');
    console.error('   FTP_PASS=password_cpanel_anda\n');
    process.exit(1);
  }

  // 1. Build frontend jika ada perubahan (default: selalu build)
  const skipBuild = process.argv.includes('--no-build');
  const frontendDir = path.join(__dirname, '../../frontend');
  const distDir = path.join(frontendDir, 'dist');
  const publicDir = path.join(__dirname, '../public');

  if (!skipBuild) {
    console.log('📦 Melakukan build frontend React (Vite + Tailwind)...');
    try {
      const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
      execSync(`${npmCmd} run build`, { cwd: frontendDir, stdio: 'inherit', shell: true });
      console.log('📋 Menyalin hasil build ke backend/public...');
      if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });
      fs.cpSync(distDir, publicDir, { recursive: true, force: true });
      console.log('✅ Build frontend selesai!\n');
    } catch (err) {
      console.error('❌ Gagal build frontend:', err.message);
      process.exit(1);
    }
  }

  // 2. Koneksi ke server FTP
  const client = new ftp.Client();
  client.ftp.verbose = false;

  try {
    console.log(`🔌 Menghubungkan ke FTP ${host} (User: ${user})...`);
    await client.access({
      host,
      user,
      password,
      secure: false, // Standard FTP cPanel
      port: 21,
    });
    console.log('✅ Terhubung ke FTP Server!\n');

    // 3. Pastikan remote directory ada (/mtv -> /home/wwwg2962/mtv)
    console.log(`📁 Menuju folder remote: ${remoteDir}...`);
    await client.ensureDir(remoteDir);

    const envPath = path.join(__dirname, '../.env');
    const scriptsDir = path.join(__dirname, '../scripts');

    // 4. Upload backend/server.js
    console.log('⬆️  Mengunggah server.js...');
    await client.uploadFrom(path.join(__dirname, '../server.js'), 'server.js');

    // 5. Upload backend/package.json
    console.log('⬆️  Mengunggah package.json...');
    await client.uploadFrom(path.join(__dirname, '../package.json'), 'package.json');

    // 5b. Upload backend/.env
    if (fs.existsSync(envPath)) {
      console.log('⬆️  Mengunggah .env...');
      await client.uploadFrom(envPath, '.env');
    }

    // 6. Upload backend/src/
    console.log('⬆️  Mensinkronkan folder src/ (logic backend, channel data & proxy)...');
    await client.uploadFromDir(path.join(__dirname, '../src'), 'src');

    // 7. Upload backend/scripts/ jika ada
    if (fs.existsSync(scriptsDir)) {
      console.log('⬆️  Mensinkronkan folder scripts/...');
      await client.uploadFromDir(scriptsDir, 'scripts');
    }

    // 8. Upload backend/public/ (tampilan web frontend SPA)
    if (fs.existsSync(publicDir)) {
      console.log('⬆️  Mensinkronkan folder public/ (tampilan web MTV frontend)...');
      await client.uploadFromDir(publicDir, 'public');
    }

    console.log('\n======================================================');
    console.log('🎉 DEPLOY BERHASIL!');
    console.log(`🌐 Website MTV Streaming siap diakses di cPanel.`);
    console.log('💡 Tips: Klik RESTART pada Setup Node.js App di cPanel jika ada perubahan logic backend.');
    console.log('======================================================\n');
  } catch (err) {
    console.error('❌ Gagal proses deploy FTP:', err.message);
    process.exit(1);
  } finally {
    client.close();
  }
}

deploy();
