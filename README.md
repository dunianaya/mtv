# 📺 MTV - Web Streaming TV Indonesia

MTV (Modern Television) adalah aplikasi web streaming siaran langsung televisi Indonesia yang dirancang dengan antarmuka **1-View Cinema Penuh**, dukungan **Tema Terang (Default White)** & **Tema Gelap**, serta sistem **Admin Panel dengan Autentikasi Keamanan dan Auto-Scan Server Otomatis**.

---

## ✨ Fitur & Pembaruan

### 1. ☀️ Tema Terang (Default White) & 🌙 Tema Gelap
- **Default Tema Terang:** Tampilan bawaan kini menggunakan tema terang bersih (*pure crisp white*) yang nyaman di mata.
- **Toggle 1-Klik:** Terdapat tombol bergambar Matahari/Bulan di header untuk beralih antara Tema Terang dan Tema Gelap kapan saja. Pilihan tema otomatis tersimpan di browser.

### 2. 📺 Mode Fullscreen TV Lengkap
- **Tombol Fullscreen Khusus di Atas & Bawah Layar:** Tombol layar penuh jelas terlihat di pojok kanan atas pemutar video serta di bar kontrol bawah.
- **Klik Ganda (Double Click):** Cukup klik dua kali pada video untuk masuk atau keluar dari mode layar penuh.
- **Tombol Pintas Keyboard:** Tekan tombol **`F`** pada keyboard untuk toggle fullscreen secara instan.

### 3. 🔐 Panel Admin dengan Autentikasi (Auth)
- **Proteksi Password Admin:**
  - Saat mengklik tombol **⚙️ Admin**, sistem akan meminta password autentikasi.
  - **Password Default:** `admin` *(dapat disesuaikan di `backend/.env` via `ADMIN_PASSWORD`)*.
  - Token otentikasi disimpan aman di browser dan otomatis disematkan pada setiap request API Admin.
  - Dilengkapi tombol **Logout**.
- **Solusi Error 404:**
  - Error 404 sebelumnya terjadi karena dropdown channel belum terpilih saat memindai. Kini dropdown otomatis mengunci channel yang sedang ditonton sebagai default.
  - Endpoint scanner `/api/admin/scan` kini memiliki fallback cerdas jika ID channel tidak dikirimkan.
- **🔍 Auto-Scan Server Baru Otomatis:**
  - Admin tidak perlu lagi meriset tautan streaming di internet!
  - Cukup pilih saluran (misal: SCTV / Indosiar) dan klik **"Mulai Scan Sekarang"**. Sistem otomatis mencari dan mengetes server live streaming baru.
  - Klik **"➕ Tambah ke Channel"** untuk memasang server baru ke saluran secara instan.

### 4. ⏱️ Cron Jobs Otomatisasi
- Berjalan otomatis di latar belakang backend (default: setiap 6 jam).
- Memantau server yang tidak aktif dan memperbarui database saluran.
- Bisa dipicu manual lewat panel admin atau file **`update-servers.bat`**.

---

## 🚀 Cara Menjalankan

1. **Jalankan Aplikasi:**
   Klik dua kali file **`start.bat`** di folder `mtv/` (atau folder utama):
   - Frontend: `http://localhost:5173` *(Tema Terang Default)*
   - Backend API: `http://localhost:5000`
2. **Login Admin:**
   - Klik tombol **⚙️ Admin** di pojok kanan atas.
   - Masukkan password: **`admin`**.
3. **Auto-Scan Server Baru:**
   - Di tab **🔍 Auto-Scan Server Baru**, pilih channel lalu klik **Mulai Scan Sekarang**.
